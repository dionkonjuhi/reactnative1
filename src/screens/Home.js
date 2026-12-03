import React  from "react";
import{View, Text, Stylesheet, Button} from 'react-native';

const Home = ({navigation}) =>{
    return(
        <View style={styles.container}>
            <Text>Welcome to my Home Page</Text>
            <Button
            title='Go to the About Screen'
            onPress={()=> navigation.navigate('About')}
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

export default Home;