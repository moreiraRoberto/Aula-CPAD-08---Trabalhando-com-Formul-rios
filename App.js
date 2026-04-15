import { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  Alert, StyleSheet, KeyboardAvoidingView, Platform
} from 'react-native';

export default function App() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [senhaVisivel, setSenhaVisivel] = useState(false);
  const [erros, setErros] = useState({});
  const [nomeUsuario, setnomeUsuario] = useState('');
  const [confirmarSenha, setconfirmarSenha] = useState('');
  const validar = () => {
    const novosErros = {};
    if (!email.includes('@')) novosErros.email = 'E-mail inválido';
    if (senha.length < 6) novosErros.senha = 'Senha deve ter mínimo 6 caracteres';
    if (senha !== confirmarSenha) novosErros.confirmar = 'As senhas não coincidem';
    setErros(novosErros);
    return Object.keys(novosErros).length === 0;
  };
  const handleLogin = () => {
    if (validar()) {
      Alert.alert('Login realizado!', `Bem-vindo, ${email}! 🎉`);
    }
  };

  const validarSenha = {};
  if (senha !== confirmarSenha) = 'Senhas Diferentes';
  else


  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <Text style={styles.titulo}>Dados Usuário</Text>
      <TextInput
        placeholder="Nome do Usuario"
        value={nomeUsuario}
        onChangeText={setnomeUsuario}
        keyboardType="tenkeyless"
        autoCapitalize="none"
        style={styles.input}
      />
    
      <Text style={styles.titulo}>🔐 Login</Text>
      <TextInput
        placeholder="E-mail"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        style={styles.input}
      />
      {erros.email && <Text style={styles.erro}>{erros.email}</Text>}
      <View style={styles.senhaContainer}>
        <TextInput
          placeholder="Senha"
          value={senha}
          onChangeText={setSenha}
          secureTextEntry={!senhaVisivel}
          style={[styles.input, { flex: 1, marginBottom: 0 }]}
        />
        <Text
          onPress={() => setSenhaVisivel(!senhaVisivel)}
          style={styles.olho}
        >
          {senhaVisivel ? '🙈' : '👁️'}
        </Text>
        
      <TextInput
        placeholder="Confirmação de Senha"
        value={confirmarSenha}
        onChangeText={setconfirmarSenha}
        secureTextEntry={!senhaVisivel}
        autoCapitalize="none"
        style={styles.input}
      />
      {erros.senha && <Text style={styles.erro}>{erros.senha}</Text>}
      {erros.confirmar && <Text style={styles.erro}>{erros.confirmar}</Text>}
      {/* Botão com cor dinâmica */}
      <TouchableOpacity 
        style={[
          styles.botao, 
          { backgroundColor: formularioValido ? '#2ecc71' : '#6c47ff' }
        ]} 
        onPress={handleLogin}
      >
        
      </TouchableOpacity>
      </View>
      {erros.senha && <Text style={styles.erro}>{erros.senha}</Text>}
      <TouchableOpacity style={styles.botao} onPress={handleLogin}>
        <Text style={styles.botaoTexto}>Entrar</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1, justifyContent: 'center',
    padding: 24, backgroundColor: '#f5f5f5',
  },
  titulo: {
    fontSize: 32, fontWeight: 'bold',
    textAlign: 'center', marginBottom: 32, color: '#333',
  },
  input: {
    backgroundColor: '#fff', borderWidth: 1, borderColor: '#ddd',
    borderRadius: 10, padding: 14, marginBottom: 8, fontSize: 16,
  },
  senhaContainer: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#fff', borderWidth: 1, borderColor: '#ddd',
    borderRadius: 10, marginBottom: 8,
  },
  olho: { padding: 14, fontSize: 20 },
  erro: { color: 'red', marginBottom: 8, marginLeft: 4 },
  botao: {
    backgroundColor: '#6c47ff', borderRadius: 10,
    padding: 16, marginTop: 16, alignItems: 'center',
  },
  botaoTexto: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});