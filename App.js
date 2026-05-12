import { useEffect, useState } from "react";
import "./App.css";

const initialForm = {
  cep: "",
  rua: "",
  bairro: "",
  cidade: ""
};

function App() {
  const [form, setForm] = useState(initialForm);
  const [addresses, setAddresses] = useState([]);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [total, setTotal] = useState(null);
  const [cidadeBusca, setCidadeBusca] = useState("");

  useEffect(() => {
    listAddresses();
    fetchCount();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm({
      ...form,
      [name]: value
    });
  }

  function showMessage(text, type) {
    setMessage(text);
    setMessageType(type);
  }

  async function listAddresses() {
    try {
      const response = await fetch("/address");
      const data = await response.json();
      setAddresses(data);
    } catch (e) {
      showMessage("Erro ao listar endereços. Verifique se o back-end está rodando.", "error");
    }
  }

  async function findByCep() {
    if (!form.cep.trim()) {
      showMessage("Informe o CEP antes de buscar.", "error");
      return;
    }
    try {
      const response = await fetch(`/address/${form.cep}`);
      if (response.status === 404) {
        showMessage("Endereço não encontrado.", "error");
        return;
      }
      const data = await response.json();
      setForm(data);
      showMessage("Endereço localizado com sucesso.", "success");
    } catch (e) {
      showMessage("Erro ao buscar endereço.", "error");
    }
  }

  async function createAddress() {
    if (!form.cep.trim() || !form.rua.trim() || !form.bairro.trim() || !form.cidade.trim()) {
      showMessage("Preencha todos os campos para cadastrar.", "error");
      return;
    }
    try {
      await fetch("/address", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      showMessage("Endereço cadastrado com sucesso.", "success");
      setForm(initialForm);
      listAddresses();
      fetchCount();
    } catch (e) {
      showMessage("Erro ao cadastrar endereço.", "error");
    }
  }

  async function deleteAddress() {
    if (!form.cep.trim()) {
      showMessage("Informe o CEP para apagar.", "error");
      return;
    }
    try {
      const response = await fetch(`/address/${form.cep}`, { method: "DELETE" });
      if (response.status === 404) {
        showMessage("CEP não encontrado.", "error");
        return;
      }
      showMessage("Endereço removido com sucesso.", "success");
      setForm(initialForm);
      listAddresses();
      fetchCount();
    } catch (e) {
      showMessage("Erro ao remover endereço.", "error");
    }
  }

  async function updateAddress() {
    if (!form.cep.trim()) {
      showMessage("Informe o CEP do endereço a atualizar.", "error");
      return;
    }
    try {
      const response = await fetch(`/address/${form.cep}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rua: form.rua,
          bairro: form.bairro,
          cidade: form.cidade
        })
      });
      if (response.status === 404) {
        showMessage("CEP não encontrado para atualização.", "error");
        return;
      }
      showMessage("Endereço atualizado com sucesso.", "success");
      listAddresses();
    } catch (e) {
      showMessage("Erro ao atualizar endereço.", "error");
    }
  }

  async function findByCity() {
    if (!cidadeBusca.trim()) {
      showMessage("Informe uma cidade para buscar.", "error");
      return;
    }
    try {
      const response = await fetch(`/address/cidade/${cidadeBusca}`);
      if (response.status === 404) {
        showMessage(`Nenhum endereço encontrado para "${cidadeBusca}".`, "error");
        setAddresses([]);
        return;
      }
      const data = await response.json();
      setAddresses(data);
      showMessage(`${data.length} endereço(s) encontrado(s) em "${cidadeBusca}".`, "success");
    } catch (e) {
      showMessage("Erro ao buscar por cidade.", "error");
    }
  }

  async function fetchCount() {
    try {
      const response = await fetch("/address/count");
      const data = await response.json();
      setTotal(data.total);
    } catch (e) {
      setTotal(null);
    }
  }

  return (
    <main className="container">
      <h1>Integração React + Spring Boot</h1>

      {total !== null && (
        <p className="counter">Total de endereços cadastrados: <strong>{total}</strong></p>
      )}

      {message && (
        <p className={`message ${messageType}`}>{message}</p>
      )}

      <label>CEP</label>
      <input
        name="cep"
        value={form.cep}
        onChange={handleChange}
        placeholder="Ex: 38400100"
      />

      <label>Rua</label>
      <input
        name="rua"
        value={form.rua}
        onChange={handleChange}
      />

      <label>Bairro</label>
      <input
        name="bairro"
        value={form.bairro}
        onChange={handleChange}
      />

      <label>Cidade</label>
      <input
        name="cidade"
        value={form.cidade}
        onChange={handleChange}
      />

      <button onClick={findByCep}>Buscar por CEP (GET)</button>
      <button onClick={createAddress}>Criar novo (POST)</button>
      <button onClick={updateAddress}>Atualizar endereço (PUT)</button>
      <button onClick={deleteAddress}>Apagar pelo CEP (DELETE)</button>
      <button onClick={() => { listAddresses(); fetchCount(); }}>Listar todos os endereços</button>

      <hr />
      <label>Buscar por cidade:</label>
      <input
        value={cidadeBusca}
        onChange={e => setCidadeBusca(e.target.value)}
        placeholder="Ex: Uberlândia"
      />
      <button onClick={findByCity}>Buscar por cidade (GET)</button>

      <table>
        <thead>
          <tr>
            <th>CEP</th>
            <th>Rua</th>
            <th>Bairro</th>
            <th>Cidade</th>
          </tr>
        </thead>
        <tbody>
          {addresses.map(address => (
            <tr
              key={address.cep}
              onClick={() => setForm(address)}
              title="Clique para carregar no formulário"
            >
              <td>{address.cep}</td>
              <td>{address.rua}</td>
              <td>{address.bairro}</td>
              <td>{address.cidade}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}

export default App;
