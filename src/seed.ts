import { db } from './lib/firebase';
import { collection, addDoc, getDocs, deleteDoc, query } from 'firebase/firestore';
import { MOCK_CLUBS, MOCK_EVENTS } from './data/mockData';

export const seedDatabase = async () => {
    try {
        console.log('Starting seed...');

        // 1. Clear existing data (optional, but good for a fresh start)
        const collections = ['clubs', 'events'];
        for (const colName of collections) {
            const q = query(collection(db, colName));
            const snapshot = await getDocs(q);
            const deletePromises = snapshot.docs.map(doc => deleteDoc(doc.ref));
            await Promise.all(deletePromises);
            console.log(`Cleared collection: ${colName}`);
        }

        // 2. Add Clubs
        for (const club of MOCK_CLUBS) {
            await addDoc(collection(db, 'clubs'), {
                ...club,
                createdAt: new Date()
            });
        }
        console.log('Added clubs');

        // 3. Add Events
        for (const event of MOCK_EVENTS) {
            await addDoc(collection(db, 'events'), {
                ...event,
                createdAt: new Date()
            });
        }
        console.log('Added events');

        alert('Firebaseへのデータ移行が完了しました！');
    } catch (error) {
        console.error('Error seeding database:', error);
        alert('データ移行中にエラーが発生しました。');
    }
};
