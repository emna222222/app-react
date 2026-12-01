import { StatusBar } from 'expo-status-bar';
import { BackHandler, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { ImageBackground } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import firebase from '../Config/index.js';

const auth = firebase.auth();

export default function NewAccount(props) {
  var email, password, confirmPassword;

  return (
    <ImageBackground
      style={styles.container}
      source={require('../assets/backround.png')}
    >

      {/* Voile vert sur l'image */}
      <View style={styles.overlay} />

      <View style={styles.card}>

        {/* Logo */}
        <View style={styles.logoCircle}>
          <Ionicons name="person-add" size={32} color="#FFFFFF" />
        </View>

        <Text style={styles.title}>
          Create account
        </Text>
        <Text style={styles.subtitle}>
          Join us in a few seconds
        </Text>

        <View style={styles.inputContainer}>
          <View style={styles.iconCircle}>
            <Ionicons name="mail-outline" size={18} color="#1F5F4A" />
          </View>
          <TextInput
            onChangeText={text => email = text}
            style={styles.inputStyle}
            inputMode='email'
            placeholder='Please enter your email'
            placeholderTextColor="#7FA593"
          />
        </View>

        <View style={styles.inputContainer}>
          <View style={styles.iconCircle}>
            <Ionicons name="lock-closed-outline" size={18} color="#1F5F4A" />
          </View>
          <TextInput
            onChangeText={text => password = text}
            style={styles.inputStyle}
            secureTextEntry={true}
            placeholder='Enter your password'
            placeholderTextColor="#7FA593"
          />
        </View>

        <View style={styles.inputContainer}>
          <View style={styles.iconCircle}>
            <Ionicons name="shield-checkmark-outline" size={18} color="#1F5F4A" />
          </View>
          <TextInput
            onChangeText={text => confirmPassword = text}
            style={styles.inputStyle}
            secureTextEntry={true}
            placeholder='Confirm your password'
            placeholderTextColor="#7FA593"
          />
        </View>

        {/* CREATE */}
        <Pressable
          onPress={() => {
            auth.createUserWithEmailAndPassword(email, password)
              .then(() => {
                const UID = auth.currentUser.uid;
                props.navigation.replace("Setting", {UID:UID});
              })
              .catch((err) => {
                alert(err.message);
              });
          }}
          style={({ pressed }) => [
            styles.createButton,
            pressed && styles.pressed,
          ]}
        >
          <Ionicons name="checkmark-circle-outline" size={21} color="#FFFFFF" />
          <Text style={styles.createText}>Create</Text>
        </Pressable>

        {/* RETURN */}
        <Pressable
          onPress={() => {
            props.navigation.goBack();
          }}
          style={({ pressed }) => [
            styles.returnButton,
            pressed && styles.pressed,
          ]}
        >
          <Ionicons name="arrow-back-outline" size={21} color="#3D5A4D" />
          <Text style={styles.returnText}>Return</Text>
        </Pressable>

      </View>

      <StatusBar style="auto" />
    </ImageBackground>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F3FAF6',
    alignItems: 'center',
    justifyContent: 'center',
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#14463A',
    opacity: 0.55,
  },

  card: {
    width: '90%',
    maxWidth: 450,
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CFE8DA',
    shadowColor: '#1F5F4A',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
  },

  logoCircle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#3FA57A',
    borderWidth: 4,
    borderColor: '#E1F3E8',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },

  title: {
    fontSize: 30,
    fontWeight: '800',
    color: '#1F5F4A',
  },

  subtitle: {
    fontSize: 14,
    color: '#7FA593',
    marginTop: 4,
    marginBottom: 18,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    height: 56,
    backgroundColor: '#F7FCF9',
    borderWidth: 1,
    borderColor: '#CFE8DA',
    borderRadius: 16,
    marginVertical: 6,
    paddingHorizontal: 10,
  },

  iconCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#E1F3E8',
    justifyContent: 'center',
    alignItems: 'center',
  },

  inputStyle: {
    flex: 1,
    height: '100%',
    paddingHorizontal: 12,
    color: '#14463A',
    fontWeight: '600',
    fontSize: 16
  },

  createButton: {
    flexDirection: 'row',
    marginTop: 18,
    backgroundColor: '#1F5F4A',
    width: '100%',
    height: 54,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 16,
    shadowColor: '#1F5F4A',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },

  createText: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: '800',
    marginLeft: 10,
  },

  returnButton: {
    flexDirection: 'row',
    marginTop: 12,
    backgroundColor: '#EEF5F1',
    borderWidth: 1.5,
    borderColor: '#CFE0D6',
    width: '100%',
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 16,
  },

  returnText: {
    fontSize: 17,
    color: '#3D5A4D',
    fontWeight: '800',
    marginLeft: 10,
  },

  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },

});