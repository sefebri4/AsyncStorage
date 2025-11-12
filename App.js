import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Button
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      storedText: '',
      inputBoxText: ''
    };
  }

  async componentDidMount() {
    const stored = await this.retrieveData();
    this.setState({ storedText: stored }); 
  }


  retrieveData = async () => {
    try {
      const value = await AsyncStorage.getItem('@AsyncStorageExample:someKey');
      return value || '';
    } catch (error) {
      console.log("Error in Fetching data");
      return '';
    }
  };

  onPressSave = async () => {
    try {
      await AsyncStorage.setItem('@AsyncStorageExample:someKey', this.state.inputBoxText);
      this.setState({ storedText: this.state.inputBoxText });
    } catch (error) {
      console.log("Error saving data");
    }
  };

  render() {
    return (
      <View style={styles.container}>
        <TextInput
          style={styles.textField}
          placeholder="Type here!"
          onChangeText={(text) => this.setState({ inputBoxText: text })}
          value={this.state.inputBoxText}
        />
        <Button
          onPress={this.onPressSave}
          title="Save"
          color="blue"
          accessibilityLabel="Click will save to database"
        />
        <Text style={styles.header}>
          Text from local Storage:
        </Text>
        <Text style={styles.text}>
          {this.state.storedText}
        </Text>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center'
  },
  header: {
    fontFamily: 'Georgia',
    fontSize: 20,
    fontWeight: 'bold',
    paddingTop: 40
  },
  text: {
    fontFamily: 'Georgia',
    fontSize: 18,
    fontStyle: 'italic',
    paddingTop: 40
  },
  textField: {
    height: 40,
    width: 300,
    borderColor: '#c0c0c0',
    borderBottomWidth: 1,
  }
});