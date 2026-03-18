package com.example.backend.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.util.UUID;

@Entity
@Table(name = "unidades")
public class Unidade {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @NotBlank(message = "A identificacao_unidade é obrigatória")
    @Column(name = "identificacao_unidade")
    private String identificacao_unidade;

    @NotNull(message = "O andar é obrigatório")
    private Integer andar;

    @NotBlank(message = "O bloco é obrigatório")
    private String bloco;

    @NotNull(message = "O id_de_condominio é obrigatório")
    @Column(name = "id_de_condominio")
    private UUID id_de_condominio;

    public Unidade() {
    }

    public Unidade(UUID id, String identificacao_unidade, Integer andar, String bloco, UUID id_de_condominio) {
        this.id = id;
        this.identificacao_unidade = identificacao_unidade;
        this.andar = andar;
        this.bloco = bloco;
        this.id_de_condominio = id_de_condominio;
    }

    public UUID getId() {
        return id;
    }

    public void setId(UUID id) {
        this.id = id;
    }

    public String getIdentificacao_unidade() {
        return identificacao_unidade;
    }

    public void setIdentificacao_unidade(String identificacao_unidade) {
        this.identificacao_unidade = identificacao_unidade;
    }

    public Integer getAndar() {
        return andar;
    }

    public void setAndar(Integer andar) {
        this.andar = andar;
    }

    public String getBloco() {
        return bloco;
    }

    public void setBloco(String bloco) {
        this.bloco = bloco;
    }

    public UUID getId_de_condominio() {
        return id_de_condominio;
    }

    public void setId_de_condominio(UUID id_de_condominio) {
        this.id_de_condominio = id_de_condominio;
    }
}
