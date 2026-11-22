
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

      <Text style={styles.title}>My Contacts</Text>
      <Text style={styles.subtitle}>Your contact list</Text>

      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#888" />

        <TextInput
          placeholder="Search contacts..."
          placeholderTextColor="#999"
          style={styles.searchInput}
        />
      </View>

      <FlatList
        data={data}
        keyExtractor={(item, index) => item.UID || String(index)}

        renderItem={({ item }) => (
          <View style={styles.card}>

            <Image
              source={require('../../assets/profile.png')}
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
                  color="#16A34A"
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
                  color="#2563EB"
                />
              </TouchableOpacity>

              {/* SMS */}
              <TouchableOpacity style={styles.actionButton}>
                <Ionicons
                  name="mail"
                  size={19}
                  color="#9333EA"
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
    backgroundColor: '#F4F6FB',
    padding: 15,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1E293B',
    marginTop: 15,
  },

  subtitle: {
    fontSize: 14,
    color: '#94A3B8',
    marginTop: 5,
    marginBottom: 20,
  },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 15,
    borderRadius: 14,
    marginBottom: 20,
    height: 50,
    elevation: 3,
  },

  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: '#333',
  },

  list: {
    paddingBottom: 20,
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginBottom: 15,
    padding: 15,
    borderRadius: 18,
    elevation: 3,
  },

  profile: {
    width: 55,
    height: 55,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: '#E2E8F0',
  },

  info: {
    flex: 1,
    marginLeft: 12,
  },

  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E293B',
  },

  pseudo: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 3,
  },

  number: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 3,
  },

  actions: {
    flexDirection: 'row',
    gap: 7,
  },

  actionButton: {
    width: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
  },

});
