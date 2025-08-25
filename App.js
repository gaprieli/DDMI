import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, TouchableHighlight, View, TouchableOpacity, Pressable} from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.texto}>botoes sobrenaturais (boooooo👻):</Text>

    <TouchableHighlight 
    style={styles.botao}
    onPress={ () => alert('Clicou!')}
    >
    <Text style={styles.botaoTexto}>salvar (o mundo)</Text>
    </TouchableHighlight>

    <TouchableOpacity
    style={styles.botao2}
    onPress={ () => alert('Clicou!')}
    >
    <Text style={styles.botaoTexto2}>salvar (o mundo)</Text>
    </TouchableOpacity>


<Pressable
    style={
      ({pressed})=>
      [
        styles.botao,
        pressed && styles.botaoPress
      ]
    }
    onPress={ () => alert('Clicou!')}
    >
    <Text style={styles.botaoTexto}>salvar (o mundo)</Text>
    </Pressable>


    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EDE8DO',
    alignItems: 'center',
    justifyContent: 'center',
  },
  texto:{
    color: '#597327'
  },
  botao:{
    backgroundColor: '#013320',
    marginTop: 20,
    padding: 10,
    borderWidth: 2,
    borderColor: '#597327',
    borderRadius: 8
  },
  botao2:{
    backgroundColor: '#597327',
    marginTop: 20,
    padding: 10,
    borderWidth: 2,
    borderColor: '#013320',
    borderRadius: 8
  },
  botaoTexto:{
    color: '#cddfadff',
    fontSize: 13,
    fontWeight: 300
  },
   botaoTexto2:{
    color: '#001a10ff',
    fontSize: 13,
    fontWeight: 400
  },
  botaoPress:{
    backgroundColor: '#cddfadff'
  }
});
