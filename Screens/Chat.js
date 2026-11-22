import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function Chat(props) {
    const currentID = props.route.params.currentID;
    const secondID = props.route.params.secondID;
  return (
    <View>
      <Text>Chat between {currentID+" +"+secondID}</Text>
    </View>
  )
}

const styles = StyleSheet.create({})