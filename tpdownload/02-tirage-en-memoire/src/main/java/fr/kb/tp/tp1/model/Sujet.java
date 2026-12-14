package fr.kb.tp.tp1.model;

public class Sujet {
        private Integer id;
        private String label;

        public Sujet(Integer id, String label) {
            this.id = id;
            this.label = label;
        }

        public Integer getId() {
            return id;
        }

        public String getLabel() {
            return label;
        }
    }
