import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';


import { SafeAreaView } from 'react-native-safe-area-context';


export default function modal() {

  const router = useRouter();



  async function adicionarTarefa(tarefa: string) {
    const tarefaStorage = await AsyncStorage.getItem('tarefas')
    let tarefasGuardadas = [];

    console.log(tarefaStorage)
    console.log("Tipo de tarefaStorage:", typeof tarefaStorage);

    tarefasGuardadas = tarefaStorage ? JSON.parse(tarefaStorage) : [];

    const novaTarefa = {
      texto: tarefa,
      status: false,
    }

    tarefasGuardadas.push(novaTarefa)

    await AsyncStorage.setItem('tarefas', JSON.stringify(tarefasGuardadas));

    router.push('/');

    console.log('Tarefa adicionada:', tarefa);
  }


  const [tarefa, setTarefa] = useState('');
  const [tarefas, setTarefas] = useState([{}]);

  return (
    <SafeAreaView  style={{ flex: 1, backgroundColor: "white" }}>
      <View style={styles.container}>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Adicionar Tarefa</Text>
        </View>

        <View style={styles.formContainer}>
          <TextInput  style={styles.input}
        placeholder="Ex. Arrumar a casa"
        value={tarefa}
        onChangeText={(texto) => setTarefa(texto)}/>
       <TouchableOpacity style={styles.button} onPress={() => adicionarTarefa(tarefa)}>
        <Text style={styles.buttonText}>Enviar</Text>
      </TouchableOpacity>
      
        </View>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingHorizontal: 20,
  },
  titleContainer: {
    marginTop: 20,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  input: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    fontSize: 16,
    color: '#333',
  },
  button: {
    backgroundColor: '#007BFF',
    paddingVertical: 15,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  formContainer: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  },

});
