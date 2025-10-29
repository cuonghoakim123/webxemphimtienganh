import { useState } from 'react';
import { db } from '@/services/firebase';
import { collection, addDoc, getDocs, Timestamp } from 'firebase/firestore';
import toast from 'react-hot-toast';
import { AlertCircle } from 'lucide-react';

const TestFirestore = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<any[]>([]);

  const testWrite = async () => {
    if (!db) {
      toast.error('Firestore chưa được khởi tạo');
      return;
    }

    setLoading(true);
    try {
      const docRef = await addDoc(collection(db, 'test'), {
        message: 'Hello from test page',
        timestamp: Timestamp.now(),
        randomNumber: Math.floor(Math.random() * 1000)
      });
      
      toast.success(`✅ Write thành công! Doc ID: ${docRef.id}`);
    } catch (error: any) {
      console.error('Write error:', error);
      
      if (error.message.includes('Missing or insufficient permissions')) {
        toast.error('❌ Firestore chưa được tạo! Xem FIX_FIRESTORE_PERMISSIONS.md', { duration: 5000 });
      } else {
        toast.error(`❌ Write failed: ${error.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  const testRead = async () => {
    if (!db) {
      toast.error('Firestore chưa được khởi tạo');
      return;
    }

    setLoading(true);
    try {
      const querySnapshot = await getDocs(collection(db, 'test'));
      const results: any[] = [];
      
      querySnapshot.forEach((doc) => {
        results.push({ id: doc.id, ...doc.data() });
      });
      
      setData(results);
      toast.success(`✅ Read thành công! Tìm thấy ${results.length} documents`);
    } catch (error: any) {
      console.error('Read error:', error);
      
      if (error.message.includes('Missing or insufficient permissions')) {
        toast.error('❌ Firestore chưa được tạo! Xem FIX_FIRESTORE_PERMISSIONS.md', { duration: 5000 });
      } else {
        toast.error(`❌ Read failed: ${error.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  const testUsers = async () => {
    if (!db) {
      toast.error('Firestore chưa được khởi tạo');
      return;
    }

    setLoading(true);
    try {
      const querySnapshot = await getDocs(collection(db, 'users'));
      const results: any[] = [];
      
      querySnapshot.forEach((doc) => {
        results.push({ id: doc.id, ...doc.data() });
      });
      
      setData(results);
      toast.success(`✅ Found ${results.length} users`);
      console.log('Users:', results);
    } catch (error: any) {
      console.error('Users error:', error);
      
      if (error.message.includes('Missing or insufficient permissions')) {
        toast.error('❌ Firestore chưa được tạo! Xem FIX_FIRESTORE_PERMISSIONS.md', { duration: 5000 });
      } else {
        toast.error(`❌ Failed: ${error.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="container-custom">
        <h1 className="text-3xl font-bold mb-8">🔥 Firestore Test Page</h1>

        {/* Error Alert */}
        <div className="bg-red-900/50 border-2 border-red-500 rounded-lg p-6 mb-6">
          <h2 className="text-xl font-bold mb-3 flex items-center gap-2">
            <AlertCircle className="w-6 h-6" />
            ❌ Nếu thấy lỗi "Missing or insufficient permissions"
          </h2>
          <div className="space-y-2 text-gray-300">
            <p className="font-semibold text-white">
              → Firestore Database chưa được tạo!
            </p>
            <p>
              <strong>Fix ngay:</strong>
            </p>
            <ol className="list-decimal list-inside space-y-1 ml-4">
              <li>
                Vào:{' '}
                <a
                  href="https://console.firebase.google.com/project/cuong-7f105/firestore"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 underline"
                >
                  Firebase Console
                </a>
              </li>
              <li>Click <strong>"Create database"</strong></li>
              <li>Location: <strong>asia-southeast1</strong></li>
              <li>Mode: <strong>"Start in test mode"</strong> ← Quan trọng!</li>
              <li>Click <strong>"Enable"</strong></li>
              <li>Chờ 30s, reload page này và test lại</li>
            </ol>
            <p className="mt-3 text-sm">
              📖 Xem chi tiết: <code className="bg-gray-800 px-2 py-1 rounded">FIX_FIRESTORE_PERMISSIONS.md</code>
            </p>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Test Operations</h2>
          
          <div className="flex gap-4 mb-6">
            <button
              onClick={testWrite}
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold disabled:opacity-50"
            >
              {loading ? 'Loading...' : 'Test Write'}
            </button>

            <button
              onClick={testRead}
              disabled={loading}
              className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg font-semibold disabled:opacity-50"
            >
              {loading ? 'Loading...' : 'Test Read'}
            </button>

            <button
              onClick={testUsers}
              disabled={loading}
              className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-lg font-semibold disabled:opacity-50"
            >
              {loading ? 'Loading...' : 'Read Users'}
            </button>
          </div>

          {data.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold mb-3">Results:</h3>
              <div className="bg-gray-900 p-4 rounded overflow-auto max-h-96">
                <pre className="text-sm text-green-400">
                  {JSON.stringify(data, null, 2)}
                </pre>
              </div>
            </div>
          )}
        </div>

        <div className="bg-yellow-900/30 border border-yellow-600 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-2">📖 Instructions:</h3>
          <ol className="list-decimal list-inside space-y-2">
            <li>Click <strong>Test Write</strong> để ghi data vào Firestore</li>
            <li>Click <strong>Test Read</strong> để đọc data từ Firestore</li>
            <li>Click <strong>Read Users</strong> để xem users collection</li>
            <li>Check console (F12) để xem logs chi tiết</li>
            <li>Check Firestore Console để xem data đã được lưu</li>
          </ol>
        </div>

        <div className="mt-6">
          <a
            href="/"
            className="text-blue-400 hover:text-blue-300 underline"
          >
            ← Back to Home
          </a>
        </div>
      </div>
    </div>
  );
};

export default TestFirestore;
