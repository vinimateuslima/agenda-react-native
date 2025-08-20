import Card from '@/components/Card';
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


interface itemLista {
  texto: string,
  status: boolean
}

export default function HomeScreen() {

const router =  useRouter();


  async function buscarTarefas() {
      const tarefaStorage = await AsyncStorage.getItem('tarefas')
      setLista(tarefaStorage ? JSON.parse(tarefaStorage) : []);

}

useEffect(() => {


  buscarTarefas();
}, [])

   async function marcarTarefa(index: number) {
      lista[index].status = !lista[index].status;
      setLista([...lista]);

      await AsyncStorage.setItem('tarefas', JSON.stringify(lista));
    }

  const [lista, setLista] = useState<itemLista[]>([])

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
      <ScrollView>
        <View style={styles.container}>
        <View>
          <Text style={styles.title}>Agendinha</Text>
        </View>

        <View style={styles.cardContainer}>
          {lista?.map((item, index) => (
            <Card key={index} texto={item.texto} checked={item.status} funcao={() => marcarTarefa(index)} />
          ))}
        </View>


      </View>

      
      
      </ScrollView>
       <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push('/modal')}
      >
        <Ionicons name="add" size={32} color="white" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 25
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  title: {
    fontSize: 25,

  },

  cardContainer: {
    display: "flex",
    paddingTop: 40,

    gap: 10
  },
   fab: {
    position: "absolute",
    bottom: 20,
    right: 160,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#e91e63",
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
  },
});
