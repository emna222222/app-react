
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
  Image,
  TouchableOpacity
} from 'react-native';

import React, { useState, useEffect } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

import firebase from '../../Config';

const database = firebase.database();

export default function List(props) {

  const UID = props.route.params.UID;

  const [data, setData] = useState([]);

  const ref_accounts = database.ref('Accounts');

  const navigation = useNavigation();

  useEffect(() => {

    ref_accounts.on('value', (snapshot) => {
      const d = [];

      snapshot.forEach((one_account) => {
        d.push(one_account.val());
      });

      setData(d);
    });

    return () => {
      ref_accounts.off();
    };

  }, []);

  return (
    <View style={styles.container}>

      {/* Décor d'arrière-plan */}
      <View style={styles.bgCircleMiddle} />
      <View style={styles.bgCircleBottom} />

      {/* Bandeau coloré */}
      <View style={styles.banner} />

      <Text style={styles.title}>My Contacts</Text>
      <Text style={styles.subtitle}>Your contact list</Text>

      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#7FA593" />

        <TextInput
          placeholder="Search contacts..."
          placeholderTextColor="#7FA593"
          style={styles.searchInput}
        />
      </View>

      <FlatList
        data={data}
        keyExtractor={(item, index) => item.UID || String(index)}

        renderItem={({ item }) => (
          <View style={styles.card}>

            <Image
              source={
                item.urlImage
                  ? { uri: item.urlImage }
                  : require('../../assets/profile.png')
              }
              style={styles.profile}
            />

            <View style={styles.info}>

              <Text style={styles.name}>{item.Nom}</Text>

              <Text style={styles.pseudo}>
                @{item.Pseudo}
              </Text>

              <Text style={styles.number}>
                {item.Numero}
              </Text>

            </View>

            <View style={styles.actions}>

              {/* APPELER */}
              <TouchableOpacity style={styles.actionButton}>
                <Ionicons
                  name="call"
                  size={19}
                  color="#1F5F4A"
                />
              </TouchableOpacity>

              {/* CHAT */}
              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => {
                  navigation.navigate('Chat', {
                    currentID: UID,
                    secondID: item.UID,
                  });
                }}
              >
                <Ionicons
                  name="chatbubble"
                  size={19}
                  color="#2E8B6A"
                />
              </TouchableOpacity>

              {/* SMS */}
              <TouchableOpacity style={styles.actionButton}>
                <Ionicons
                  name="mail"
                  size={19}
                  color="#3FA57A"
                />
              </TouchableOpacity>

            </View>

          </View>
        )}

        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F3FAF6',
    padding: 15,
    overflow: 'hidden',
  },

  bgCircleMiddle: {
    position: 'absolute',
    top: 220,
    right: -90,
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: '#CDEBDA',
    opacity: 0.6,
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

  banner: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 165,
    backgroundColor: '#1F5F4A',
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },

  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.5,
    marginTop: 30,
  },

  subtitle: {
    fontSize: 14,
    color: '#CFE8DA',
    marginTop: 5,
    marginBottom: 24,
  },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 15,
    borderRadius: 16,
    marginBottom: 20,
    height: 52,
    borderWidth: 1,
    borderColor: '#CFE8DA',
    shadowColor: '#1F5F4A',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 5,
  },

  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    fontWeight: '600',
    color: '#14463A',
  },

  list: {
    paddingBottom: 20,
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginBottom: 14,
    padding: 15,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#CFE8DA',
    shadowColor: '#1F5F4A',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },

  profile: {
    width: 55,
    height: 55,
    borderRadius: 28,
    backgroundColor: '#3FA57A',
    borderWidth: 2,
    borderColor: '#CFE8DA',
  },

  info: {
    flex: 1,
    marginLeft: 12,
  },

  name: {
    fontSize: 16,
    fontWeight: '800',
    color: '#14463A',
  },

  pseudo: {
    fontSize: 12,
    fontWeight: '600',
    color: '#3FA57A',
    marginTop: 3,
  },

  number: {
    fontSize: 12,
    color: '#7FA593',
    marginTop: 3,
  },

  actions: {
    flexDirection: 'row',
    gap: 7,
  },

  actionButton: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: '#E1F3E8',
    borderWidth: 1,
    borderColor: '#CFE8DA',
    justifyContent: 'center',
    alignItems: 'center',
  },

});
