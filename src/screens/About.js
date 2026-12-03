import React  from "react";
import{View, Text, Stylesheet, Button} from 'react-native';

const About = ({navigation}) =>{
    return(
        <View style={styles.container}>
            <Text>Welcome to my About Page</Text>
            <Button
            title='Go to the Home Screen'
            onPress={()=> navigation.goBack('About')}
            />

        </View>
    );
}

const styles = Stylesheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    }
})

export default About;