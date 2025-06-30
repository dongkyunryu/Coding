package com.example.sco;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;

@RestController
public class ScoController {
    private final ScoRepository repository;

    public ScoController(ScoRepository repository) {
        this.repository = repository;
    }

    @GetMapping("/sco")
    public List<Sco> list() {
        return repository.findAll();
    }
}
