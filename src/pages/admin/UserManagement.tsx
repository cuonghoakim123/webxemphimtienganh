import React, { useEffect, useState } from 'react';
import { useAdminStore } from '@/store/adminStore';
import { User } from '@/types';

const UserManagement: React.FC = () => {
  const { users, loading, error, fetchUsers, updateUserRole } = useAdminStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [selectedRole, setSelectedRole] = useState<'user' | 'admin'>('user');

  const handleEditClick = (user: User) => {
    setSelectedUser(user);
    setSelectedRole(user.role || 'user');
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedUser(null);
  };

  const handleSaveRole = async () => {
    if (selectedUser) {
      await updateUserRole(selectedUser.uid, selectedRole);
      handleCloseModal();
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  if (loading) {
    return <div>Loading users...</div>;
  }

  if (error) {
    return <div className="text-red-500">Error: {error}</div>;
  }

    return (
    <div>
      <h1 className="text-3xl font-bold mb-4">User Management</h1>
      <div className="bg-gray-800 rounded-lg shadow-lg p-6">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-700">
              <th className="p-4">Display Name</th>
              <th className="p-4">Email</th>
              <th className="p-4">Role</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.uid} className="border-b border-gray-700 hover:bg-gray-700">
                <td className="p-4">{user.displayName}</td>
                <td className="p-4">{user.email}</td>
                <td className="p-4">{user.role || 'user'}</td>
                <td className="p-4">
                  <button onClick={() => handleEditClick(user)} className="text-blue-500 hover:underline">Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-gray-800 p-6 rounded-lg shadow-lg w-full max-w-md">
            <h3 className="text-2xl font-bold mb-4">Edit User: {selectedUser.displayName}</h3>
            <div>
              <label htmlFor="role" className="block text-gray-400 mb-2">Role</label>
              <select
                id="role"
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value as 'user' | 'admin')}
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                onClick={handleCloseModal}
                className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-lg mr-2 transition duration-300"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveRole}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition duration-300"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManagement;

