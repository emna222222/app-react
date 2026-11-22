
import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Image,
  StyleSheet,
  Pressable,
  Alert
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import firebase from '../../Config';

const database = firebase.database();
const auth = firebase.auth();

export default function Setting(props) {

  const UID = props.route.params.UID;
  const ref_accounts = database.ref('Accounts');

  const [Nom, setNom] = useState('anonyme');
  const [Pseudo, setPseudo] = useState('');
  const [Numero, setNumero] = useState('');

  return (
    <View style={styles.container}>

      <View style={styles.card}>

        <Text style={styles.title}>Settings</Text>

        <View style={styles.avatarContainer}>
          <Image
            source={require('../../assets/profile.png')}
            style={styles.avatar}
          />
        </View>

        <Text style={styles.sectionTitle}>Account information</Text>

        <View style={styles.inputContainer}>
          <Ionicons name="person-outline" size={20} color="#850026" />
          <TextInput
            onChangeText={setNom}
            value={Nom}
            placeholder="Nom"
            placeholderTextColor="#9B6675"
            style={styles.textinpitStyle}
          />
        </View>

        <View style={styles.inputContainer}>
          <Ionicons name="at-outline" size={20} color="#850026" />
          <TextInput
            onChangeText={setPseudo}
            value={Pseudo}
            placeholder="Pseudo"
            placeholderTextColor="#9B6675"
            style={styles.textinpitStyle}
          />
        </View>

        <View style={styles.inputContainer}>
          <Ionicons name="call-outline" size={20} color="#850026" />
          <TextInput
            onChangeText={setNumero}
            value={Numero}
            placeholder="Numéro"
            placeholderTextColor="#9B6675"
            keyboardType="phone-pad"
            style={styles.textinpitStyle}
          />
        </View>

        {/* SAVE */}
        <Pressable
          onPress={() => {
            const ref_MyAccount = ref_accounts.child(UID);

            ref_MyAccount.set({
              UID,
              Nom,
              Pseudo,
              Numero,
            })
              .then(() => {
                alert('Done.');
              })
              .catch((err) => {
                alert(err);
              });
          }}
          style={styles.saveButton}
        >
          <Ionicons name="save-outline" size={21} color="#FFFFFF" />
          <Text style={styles.saveText}>Save</Text>
        </Pressable>

        {/* DISCONNECT */}
        <Pressable
          onPress={() => {
            auth.signOut()
              .then(() => {
                props.navigation.replace('Auth');
              })
              .catch((err) => {
                alert(err);
              });
          }}
          style={styles.disconnectButton}
        >
          <Ionicons name="log-out-outline" size={21} color="#FFFFFF" />
          <Text style={styles.disconnectText}>Déconnecter</Text>
        </Pressable>

        {/* DELETE ACCOUNT */}
        <Pressable
          onPress={() => {
            Alert.alert(
              'Supprimer le compte',
              'Voulez-vous vraiment supprimer votre compte ? Cette action est définitive.',
              [
                {
                  text: 'Annuler',
                  style: 'cancel',
                },
                {
                  text: 'Supprimer',
                  style: 'destructive',
                  onPress: () => {
                    const user = auth.currentUser;

                    if (!user) {
                      alert('Aucun utilisateur connecté.');
                      return;
                    }

                    ref_accounts.child(UID).remove()
                      .then(() => {
                        return user.delete();
                      })
                      .then(() => {
                        props.navigation.replace('Auth');
                      })
                      .catch((err) => {
                        alert(err);
                      });
                  },
                },
              ]
            );
          }}
          style={styles.deleteButton}
        >
          <Ionicons name="trash-outline" size={21} color="#FFFFFF" />
          <Text style={styles.deleteText}>Supprimer le compte</Text>
        </Pressable>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFF5F6',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  card: {
    width: '100%',
    maxWidth: 450,
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 25,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F6D5DA',
    shadowColor: '#850026',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 6,
  },

  title: {
    fontSize: 30,
    fontWeight: '800',
    color: '#850026',
    marginBottom: 20,
  },

  avatarContainer: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#FD5865',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 5,
    borderColor: '#850026',
    shadowColor: '#850026',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },

  avatar: {
    width: 140,
    height: 140,
    borderRadius: 70,
  },

  sectionTitle: {
    alignSelf: 'flex-start',
    fontSize: 16,
    fontWeight: '700',
    color: '#850026',
    marginBottom: 8,
    marginTop: 5,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    height: 52,
    backgroundColor: '#FFF5F6',
    borderWidth: 1,
    borderColor: '#F5C5CC',
    borderRadius: 14,
    marginVertical: 6,
    paddingHorizontal: 12,
  },

  textinpitStyle: {
    flex: 1,
    height: '100%',
    paddingHorizontal: 10,
    fontSize: 16,
    fontWeight: '600',
    color: '#850026',
  },

  saveButton: {
    flexDirection: 'row',
    marginTop: 20,
    backgroundColor: '#850026',
    width: '100%',
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 14,
    shadowColor: '#850026',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 5,
  },

  saveText: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: '800',
    marginLeft: 10,
  },

  disconnectButton: {
    marginTop: 12,
    backgroundColor: '#777777',
    width: '100%',
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 14,
    flexDirection: 'row',
  },

  disconnectText: {
    fontSize: 17,
    color: '#FFFFFF',
    fontWeight: '800',
    marginLeft: 10,
  },

  deleteButton: {
    marginTop: 12,
    backgroundColor: '#C1123F',
    width: '100%',
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 14,
    flexDirection: 'row',
  },

  deleteText: {
    fontSize: 17,
    color: '#FFFFFF',
    fontWeight: '800',
    marginLeft: 10,
  },

});
