package com.example.backend.controller;

import com.example.backend.model.Unidade;
import com.example.backend.service.UnidadeService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/unidades")
@CrossOrigin(origins = "*")
@Tag(name = "Unidades", description = "Endpoints para gerenciamento de unidades")
public class UnidadeController {

    private final UnidadeService service;

    public UnidadeController(UnidadeService service) {
        this.service = service;
    }

    @PostMapping
    @Operation(summary = "Cadastro individual de uma unidade")
    public ResponseEntity<Unidade> create(@Valid @RequestBody Unidade unidade) {
        Unidade saved = service.save(unidade);
        return new ResponseEntity<>(saved, HttpStatus.CREATED);
    }

    @PostMapping("/bulk")
    @Operation(summary = "Cadastro em massa de unidades")
    public ResponseEntity<List<Unidade>> createBulk(@Valid @RequestBody List<Unidade> unidades) {
        List<Unidade> saved = service.saveAll(unidades);
        return new ResponseEntity<>(saved, HttpStatus.CREATED);
    }

    @GetMapping
    @Operation(summary = "Listagem de todas as unidades cadastradas")
    public ResponseEntity<List<Unidade>> getAll() {
        return ResponseEntity.ok(service.findAll());
    }
}
