
import { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Image,
  StyleSheet,
  Pressable,
  Alert,
  TouchableOpacity,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { File } from 'expo-file-system';
import { supabase } from '../../Config';

import firebase from '../../Config';

const database = firebase.database();
const auth = firebase.auth();

export default function Setting(props) {
  const UID = props.route.params.UID;
  const ref_accounts = database.ref('Accounts');
  const ref_MyAccount = ref_accounts.child(UID);

  const [Nom, setNom] = useState('');
  const [Pseudo, setPseudo] = useState('');
  const [Numero, setNumero] = useState('');
  const [urlImage, setUrlImage] = useState('');

  // Chargement des informations du compte
  useEffect(() => {
    ref_MyAccount.on('value', (snapshot) => {
      const data = snapshot.val();

      if (data) {
        setNom(data.Nom);
        setPseudo(data.Pseudo);
        setNumero(data.Numero);
        data.urlImage ? setUrlImage(data.urlImage) : setUrlImage('');
      }
    });

    return () => {
      ref_MyAccount.off();
    };
  }, [UID]);

  // Upload de l'image vers Supabase
  const uploadimageToSupabase = async (localURL) => {
    try {
      const arrayBuffer = await new File(localURL).arrayBuffer();

      const fileName = Date.now() + '.jpg';

      await supabase.storage
        .from('imagesprofils')
        .upload(fileName, arrayBuffer, {
          contentType: 'image/jpeg',
          upsert: true,
        });

      const { data } = supabase.storage
        .from('imagesprofils')
        .getPublicUrl(fileName);

      return data.publicUrl;
    } catch (e) {
      console.log('UPLOAD FAILURE:', e.message);
      return null;
    }
  };

  // Sélection d'une image
  const pickImage = async () => {
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      Alert.alert('Permission required');
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images', 'videos'],
      allowsEditing: false,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      const localURL = result.assets[0].uri;
      const uploadedUrl = await uploadimageToSupabase(localURL);

      if (uploadedUrl) {
        setUrlImage(uploadedUrl);
        ref_MyAccount.update({ urlImage: uploadedUrl });
      }
    }
  };

  return (
    <View style={styles.container}>

      {/* Décor d'arrière-plan */}
      <View style={styles.bgCircleTop} />
      <View style={styles.bgCircleBottom} />

      <View style={styles.card}>

        {/* Bandeau coloré */}
        <View style={styles.banner} />

        <Text style={styles.title}>Settings</Text>

        <View style={styles.avatarContainer}>
          <TouchableOpacity onPress={pickImage}>
            <Image
              source={
                urlImage == ''
                  ? require('../../assets/profile.png')
                  : { uri: urlImage }
              }
              style={styles.avatar}
            />
          </TouchableOpacity>

          <View style={styles.cameraBadge}>
            <Ionicons name="camera" size={16} color="#FFFFFF" />
          </View>
        </View>

        <View style={styles.sectionRow}>
          <View style={styles.sectionBar} />
          <Text style={styles.sectionTitle}>Account information</Text>
        </View>

        <View style={styles.inputContainer}>
          <View style={styles.iconCircle}>
            <Ionicons name="person-outline" size={18} color="#1F5F4A" />
          </View>

          <TextInput
            onChangeText={setNom}
            value={Nom}
            placeholder="Nom"
            placeholderTextColor="#7FA593"
            style={styles.textinpitStyle}
          />
        </View>

        <View style={styles.inputContainer}>
          <View style={styles.iconCircle}>
            <Ionicons name="at-outline" size={18} color="#1F5F4A" />
          </View>

          <TextInput
            onChangeText={setPseudo}
            value={Pseudo}
            placeholder="Pseudo"
            placeholderTextColor="#7FA593"
            style={styles.textinpitStyle}
          />
        </View>

        <View style={styles.inputContainer}>
          <View style={styles.iconCircle}>
            <Ionicons name="call-outline" size={18} color="#1F5F4A" />
          </View>

          <TextInput
            onChangeText={setNumero}
            value={Numero}
            placeholder="Numéro"
            placeholderTextColor="#7FA593"
            style={styles.textinpitStyle}
          />
        </View>

        {/* Bouton Save */}
        <Pressable
          onPress={() => {
            const ref_MyAccount = ref_accounts.child(UID);

            ref_MyAccount.set({
              UID,
              Nom,
              Pseudo,
              Numero,
              urlImage,
            })
              .then(() => {
                alert('Done.');
              })
              .catch((err) => {
                alert(err);
              });
          }}
          style={({ pressed }) => [
            styles.saveButton,
            pressed && styles.pressed,
          ]}
        >
          <Ionicons name="save-outline" size={21} color="#FFFFFF" />
          <Text style={styles.saveText}>Save</Text>
        </Pressable>

        <View style={styles.divider} />

        {/* Déconnexion */}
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
          style={({ pressed }) => [
            styles.disconnectButton,
            pressed && styles.pressed,
          ]}
        >
          <Ionicons name="log-out-outline" size={21} color="#3D5A4D" />
          <Text style={styles.disconnectText}>Déconnecter</Text>
        </Pressable>

        {/* Suppression du compte */}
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
          style={({ pressed }) => [
            styles.deleteButton,
            pressed && styles.pressed,
          ]}
        >
          <Ionicons name="trash-outline" size={21} color="#B3261E" />
          <Text style={styles.deleteText}>Supprimer le compte</Text>
        </Pressable>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3FAF6',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    overflow: 'hidden',
  },

  bgCircleTop: {
    position: 'absolute',
    top: -90,
    right: -70,
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: '#CDEBDA',
    opacity: 0.7,
  },

  bgCircleBottom: {
    position: 'absolute',
    bottom: -110,
    left: -80,
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: '#DDF1E4',
    opacity: 0.9,
  },

  card: {
    width: '100%',
    maxWidth: 450,
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    paddingHorizontal: 24,
    paddingBottom: 24,
    paddingTop: 0,
    alignItems: 'center',
    overflow: 'hidden',

    borderWidth: 1,
    borderColor: '#CFE8DA',

    shadowColor: '#1F5F4A',
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
  },

  banner: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 110,
    backgroundColor: '#1F5F4A',
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },

  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 1,
    marginTop: 22,
    marginBottom: 14,
  },

  avatarContainer: {
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 22,
    borderWidth: 5,
    borderColor: '#FFFFFF',

    shadowColor: '#1F5F4A',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#3FA57A',
  },

  cameraBadge: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#3FA57A',
    borderWidth: 3,
    borderColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginBottom: 8,
    marginTop: 2,
  },

  sectionBar: {
    width: 4,
    height: 18,
    borderRadius: 2,
    backgroundColor: '#3FA57A',
    marginRight: 8,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F5F4A',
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

  textinpitStyle: {
    flex: 1,
    height: '100%',
    paddingHorizontal: 12,
    fontSize: 16,
    fontWeight: '600',
    color: '#14463A',
  },

  saveButton: {
    flexDirection: 'row',
    marginTop: 20,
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

  saveText: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: '800',
    marginLeft: 10,
  },

  divider: {
    width: '100%',
    height: 1,
    backgroundColor: '#DCEFE4',
    marginTop: 20,
    marginBottom: 8,
  },

  disconnectButton: {
    flexDirection: 'row',
    marginTop: 8,
    backgroundColor: '#EEF5F1',
    borderWidth: 1.5,
    borderColor: '#CFE0D6',
    width: '100%',
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 16,
  },

  disconnectText: {
    fontSize: 17,
    color: '#3D5A4D',
    fontWeight: '800',
    marginLeft: 10,
  },

  deleteButton: {
    flexDirection: 'row',
    marginTop: 12,
    backgroundColor: '#FDF0EE',
    borderWidth: 1.5,
    borderColor: '#F2C4BF',
    width: '100%',
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 16,
  },

  deleteText: {
    fontSize: 17,
    color: '#B3261E',
    fontWeight: '800',
    marginLeft: 10,
  },

  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
});
