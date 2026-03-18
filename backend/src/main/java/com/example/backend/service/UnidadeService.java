package com.example.backend.service;

import com.example.backend.model.Unidade;
import com.example.backend.repository.UnidadeRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class UnidadeService {

    private final UnidadeRepository repository;

    public UnidadeService(UnidadeRepository repository) {
        this.repository = repository;
    }

    public Unidade save(Unidade unidade) {
        return repository.save(unidade);
    }
    @Transactional
    public List<Unidade> saveAll(List<Unidade> unidades) {
        
        return repository.saveAll(unidades);
    }

    public List<Unidade> findAll() {
        return repository.findAll();
    }
}
