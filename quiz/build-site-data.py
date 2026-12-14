"""Export the quiz bank for the static site. Run with python3 quiz/build-site-data.py."""

import json
import re
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
QUESTION = re.compile(
    r"Q \[([^\]]+)\] (.+)\nA\. (.+)\nB\. (.+)\nC\. (.+)\n"
    r"R ([ABC])\. (.+)\nExplication : (.+)"
)
NUMBERED = re.compile(r"Quiz (\d{3})(?: · Nouvelle série)?")
THEMATIC = re.compile(r"Quiz thématique (\d{2}) · (.+)")


def quiz_info(heading):
    if heading == "Quiz blanc initial":
        return "blanc", heading, "cibles", "Architecture web"

    thematic = THEMATIC.fullmatch(heading)
    if thematic:
        number, topic = thematic.groups()
        return f"theme-{number}", topic, "cibles", f"Thématique {number}"

    numbered = NUMBERED.fullmatch(heading)
    if not numbered:
        raise ValueError(f"Titre de quiz inconnu : {heading}")

    number = numbered[1]
    if int(number) <= 100:
        return number, f"Quiz {number}", "mixtes", "Série mixte"
    if int(number) <= 112:
        return number, f"Quiz {number}", "supplementaires", "Série 300 questions"
    return number, f"Quiz {number}", "recents", "Nouvelle série"


def read_quizzes(source):
    _, *sections = re.split(r"^=== (.+) ===$", source, flags=re.MULTILINE)
    quizzes = []
    seen = set()
    for heading, content in zip(sections[::2], sections[1::2]):
        quiz_id, title, group, subtitle = quiz_info(heading)
        questions = []
        legacy_indexes = []
        for block in content.strip().split("\n\n"):
            match = QUESTION.fullmatch(block)
            if not match:
                raise ValueError(f"Question illisible dans {heading} : {block!r}")

            question_id, prompt, a, b, c, letter, answer, explanation = match.groups()
            options = [a, b, c]
            correct = "ABC".index(letter)
            if question_id in seen or options[correct] != answer:
                raise ValueError(f"Identifiant dupliqué ou corrigé incohérent : {question_id}")
            seen.add(question_id)
            legacy_indexes.append(int(question_id.rsplit("-", 1)[1]) - 1)
            questions.append({
                "prompt": prompt,
                "options": options,
                "answer": correct,
                "explanation": explanation,
            })

        quiz = {
            "id": quiz_id,
            "title": title,
            "group": group,
            "subtitle": subtitle,
            "questions": questions,
        }
        if legacy_indexes != list(range(len(questions))):
            quiz["legacyQuestionIndexes"] = legacy_indexes
        quizzes.append(quiz)

    if not quizzes or len({quiz["id"] for quiz in quizzes}) != len(quizzes):
        raise ValueError("Le catalogue est vide ou contient des quiz dupliqués.")
    return quizzes


if __name__ == "__main__":
    quizzes = read_quizzes((ROOT / "Questions-Reponses-Web.txt").read_text(encoding="utf-8"))
    data = ",\n".join(
        json.dumps(quiz, ensure_ascii=False, separators=(",", ":")) for quiz in quizzes
    )
    (ROOT / "docs" / "quizzes.json").write_text(f"[\n{data}\n]\n", encoding="utf-8")
