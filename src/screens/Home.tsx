import React, { useEffect, useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import useAuth from '../api/UserAuth';
import styles from './HomeStyles';

export default function HomeScreen({ navigation }: any) {
    interface User {
        id: number;
        name: string;
        email: string;
    }
    const { getUser, logout } = useAuth();
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const res = await getUser();
                console.log('Fetched user data in HomeScreen:', res.data);
                setUser(res.data);
            } catch {
                navigation.replace('Login');
            }finally {
                setLoading(false);
            }
        };
        fetchUser();
        console.log('User state after fetch:', user);
    }, []);

    const handleLogout = async () => {
        await logout();
        navigation.replace('Login');
    };

   if (loading) {
        return (
            <View style={styles.container}>
                <Text>Carregando...</Text>
            </View>
        );
   }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Bem-vindo, {user?.name || 'Usuário'}!</Text>
            <Text>Email: {user?.email}</Text>
            <View style={{ marginTop: 20 }} />
            <Button title="Logout" onPress={handleLogout} />
        </View>
    );
}

