
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableHighlight,
  TouchableOpacity,
  View,
  Alert,
} from "react-native";

import { useEffect, useState } from "react";
import firebase from "../Config";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

const database = firebase.database();
const ref_All_Discussions = database.ref("ListDiscussions");

export default function Chat(props) {
  const currentID = props.route.params.currentID;
  const secondID = props.route.params.secondID;

  const id_Disc =
    currentID > secondID
      ? currentID + secondID
      : secondID + currentID;

  const ref_One_Disc = ref_All_Discussions.child(id_Disc);
  const ref_Messagerie = ref_One_Disc.child("Messages");

  const [message, setMessage] = useState("");
  const [messageList, setMessageList] = useState([]);
  const [OtherisTyping, setOtherisTyping] = useState(false);

  const ref_other_type = ref_One_Disc.child(secondID + "typing");

  // Vérification si l'autre utilisateur écrit
  useEffect(() => {
    ref_other_type.on("value", (snapshot) => {
      setOtherisTyping(snapshot.val());
    });

    return () => {
      ref_other_type.off();
    };
  }, []);

  // Lecture des messages
  useEffect(() => {
    ref_Messagerie.on("value", (snapshot) => {
      var d = [];

      snapshot.forEach((one_msg) => {
        d.push(one_msg.val());
      });

      setMessageList(d);
    });

    return () => {
      ref_Messagerie.off();
    };
  }, []);

  // Confirmation avant suppression
  const confirmDelete = (messageId) => {
    Alert.alert(
      "Confirmer la suppression",
      "Voulez-vous vraiment supprimer ce message ?",
      [
        {
          text: "Annuler",
          style: "cancel",
        },
        {
          text: "Supprimer",
          style: "destructive",
          onPress: () => {
            ref_Messagerie.child(messageId).remove();
          },
        },
      ],
      { cancelable: true }
    );
  };

  return (
    <View style={styles.container}>
      {/* Décor d'arrière-plan */}
      <View style={styles.bgCircleTop} />
      <View style={styles.bgCircleBottom} />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Image
            source={require("../assets/profile.png")}
            style={styles.avatar}
          />

          <View>
            <Text style={styles.nom}>Nom du contact</Text>

            <View style={styles.statusRow}>
              <View style={styles.statusDot} />
              <Text style={styles.status}>En ligne</Text>

              {OtherisTyping && (
                <Text style={styles.status}>En train d'écrire</Text>
              )}
            </View>
          </View>
        </View>

        <View style={styles.headerActions}>
          <View style={styles.headerIconButton}>
            <Ionicons name="call-outline" size={20} color="#FFFFFF" />
          </View>

          <View style={styles.headerIconButton}>
            <Ionicons name="ellipsis-vertical" size={20} color="#FFFFFF" />
          </View>
        </View>
      </View>

      {/* Liste des messages */}
      <FlatList
        data={messageList}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.messagesContent}
        renderItem={({ item }) => {
          const mine = item.sender === currentID;

          return (
            <View
              style={[
                styles.bubble,
                mine ? styles.bubbleMine : styles.bubbleOther,
              ]}
            >
              <Image
                source={require("../assets/profile.png")}
                style={styles.bubbleAvatar}
              />

              <View style={styles.bubbleContent}>
                <Text style={mine ? styles.textMine : styles.textOther}>
                  {item.text}
                </Text>

                <Text style={mine ? styles.timeMine : styles.timeOther}>
                  {item.time}
                </Text>
              </View>

              {mine && (
                <TouchableOpacity
                  onPress={() => confirmDelete(item.id)}
                >
                  <MaterialCommunityIcons
                    name="delete-circle"
                    size={24}
                    color="#FF0000"
                  />
                </TouchableOpacity>
              )}
            </View>
          );
        }}
      />

      {/* Zone de saisie */}
      <View style={styles.inputArea}>
        <View style={styles.inputBox}>
          <Ionicons name="happy-outline" size={23} color="#3FA57A" />

          <TextInput
            onFocus={() => {
              const ref_me_type = ref_One_Disc.child(currentID + "typing");
              ref_me_type.set(true);
            }}
            onBlur={() => {
              const ref_me_type = ref_One_Disc.child(currentID + "typing");
              ref_me_type.set(false);
            }}
            value={message}
            onChangeText={(txt) => {
              setMessage(txt);
            }}
            placeholder="Votre message..."
            placeholderTextColor="#7FA593"
            style={styles.input}
          />
        </View>

        <TouchableHighlight
          onPress={() => {
            if (!message.trim()) return;

            const key = ref_Messagerie.push().key;
            const ref_oneMessage = ref_Messagerie.child(key);

            ref_oneMessage.set({
              id: key,
              type: "texte",
              text: message,
              sender: currentID,
              receiver: secondID,
              time: new Date().toLocaleString(),
            });

            setMessage("");

            const ref_me_type = ref_One_Disc.child(currentID + "typing");
            ref_me_type.set(false);
          }}
          underlayColor="#14463A"
          activeOpacity={0.5}
          style={styles.sendButton}
        >
          <Ionicons name="send" size={21} color="#FFFFFF" />
        </TouchableHighlight>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3FAF6",
    overflow: "hidden",
  },

  bgCircleTop: {
    position: "absolute",
    top: 160,
    right: -90,
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: "#CDEBDA",
    opacity: 0.6,
  },

  bgCircleBottom: {
    position: "absolute",
    bottom: 40,
    left: -90,
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: "#DDF1E4",
    opacity: 0.9,
  },

  header: {
    backgroundColor: "#1F5F4A",
    paddingHorizontal: 15,
    paddingTop: 48,
    paddingBottom: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    shadowColor: "#1F5F4A",
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 8,
  },

  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#3FA57A",
    borderWidth: 2,
    borderColor: "#CFE8DA",
    marginRight: 12,
  },

  nom: {
    fontSize: 17,
    fontWeight: "800",
    color: "#FFFFFF",
  },

  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 3,
  },

  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#7BE0A8",
    marginRight: 6,
  },

  status: {
    fontSize: 12,
    color: "#CFE8DA",
  },

  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  headerIconButton: {
    width: 38,
    height: 38,
    borderRadius: 13,
    backgroundColor: "rgba(255,255,255,0.15)",
    justifyContent: "center",
    alignItems: "center",
  },

  messagesContent: {
    padding: 15,
    paddingBottom: 20,
  },

  bubble: {
    flexDirection: "row",
    alignItems: "flex-end",
    maxWidth: "80%",
    marginVertical: 5,
    padding: 10,
    borderRadius: 18,
  },

  bubbleMine: {
    alignSelf: "flex-start",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#CFE8DA",
    borderBottomLeftRadius: 4,
    shadowColor: "#1F5F4A",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },

  bubbleOther: {
    alignSelf: "flex-end",
    backgroundColor: "#2E8B6A",
    borderBottomRightRadius: 4,
    shadowColor: "#1F5F4A",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },

  bubbleAvatar: {
    width: 25,
    height: 25,
    borderRadius: 13,
    backgroundColor: "#3FA57A",
    marginRight: 8,
  },

  bubbleContent: {
    flexShrink: 1,
  },

  textMine: {
    fontSize: 15,
    color: "#14463A",
  },

  textOther: {
    fontSize: 15,
    color: "#FFFFFF",
  },

  timeMine: {
    fontSize: 10,
    color: "#7FA593",
    marginTop: 3,
  },

  timeOther: {
    fontSize: 10,
    color: "#CFE8DA",
    marginTop: 3,
  },

  inputArea: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: "transparent",
    gap: 10,
  },

  inputBox: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 26,
    borderWidth: 1,
    borderColor: "#CFE8DA",
    paddingHorizontal: 14,
    height: 52,
    gap: 12,
    shadowColor: "#1F5F4A",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },

  input: {
    flex: 1,
    fontSize: 15,
    fontWeight: "600",
    color: "#14463A",
  },

  sendButton: {
    width: 52,
    height: 52,
    borderRadius: 18,
    backgroundColor: "#1F5F4A",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#1F5F4A",
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
});
