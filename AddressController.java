package com.example.demo;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Arrays;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@CrossOrigin(origins = "*")
public class AddressController {

    private final List<Address> addresses = new ArrayList<>(
            Arrays.asList(
                    new Address("38400100", "Floriano Peixoto", "Centro", "Uberlândia"),
                    new Address("38400200", "Tiradentes", "Fundinho", "Uberlândia"),
                    new Address("38400300", "Lions Clube", "Osvaldo Rezende", "Uberlândia")
            )
    );

    // -------------------------------------------------------
    // Endpoints da atividade anterior
    // -------------------------------------------------------

    @GetMapping("/hello")
    public String helloWorld() {
        return "Hello World!";
    }

    @GetMapping("/address")
    public List<Address> getAddresses() {
        return this.addresses;
    }

    // Endpoint 3: Contar total de endereços (GET /address/count)
    // IMPORTANTE: declarado ANTES de /address/{cep} para evitar conflito de rota no Spring
    @GetMapping("/address/count")
    public Map<String, Integer> countAddresses() {
        Map<String, Integer> response = new HashMap<>();
        response.put("total", this.addresses.size());
        return response;
    }

    // Endpoint 2: Buscar endereços por cidade (GET /address/cidade/{cidade})
    // Declarado ANTES de /address/{cep} pelo mesmo motivo
    @GetMapping("/address/cidade/{cidade}")
    public ResponseEntity<List<Address>> getAddressesByCity(@PathVariable String cidade) {
        List<Address> result = this.addresses.stream()
                .filter(a -> a.getCidade().equalsIgnoreCase(cidade))
                .collect(Collectors.toList());

        if (result.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(result);
    }

    @GetMapping("/address/{cep}")
    public ResponseEntity<Address> getAddress(@PathVariable String cep) {
        for (Address address : this.addresses) {
            if (address.getCep().equals(cep)) {
                return ResponseEntity.ok(address);
            }
        }
        return ResponseEntity.notFound().build();
    }

    @PostMapping("/address")
    public ResponseEntity<Void> addAddress(@RequestBody Address address) {
        this.addresses.add(address);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/address/{cep}")
    public ResponseEntity<Void> deleteAddress(@PathVariable String cep) {
        boolean removed = this.addresses.removeIf(address -> address.getCep().equals(cep));
        if (removed) {
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }

    // Endpoint 1: Atualizar endereço pelo CEP (PUT /address/{cep})
    @PutMapping("/address/{cep}")
    public ResponseEntity<Address> updateAddress(@PathVariable String cep,
                                                 @RequestBody Address updated) {
        for (Address address : this.addresses) {
            if (address.getCep().equals(cep)) {
                address.setRua(updated.getRua());
                address.setBairro(updated.getBairro());
                address.setCidade(updated.getCidade());
                return ResponseEntity.ok(address);
            }
        }
        return ResponseEntity.notFound().build();
    }
}
