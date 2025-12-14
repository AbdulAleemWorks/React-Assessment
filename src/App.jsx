import { useState, useEffect, useCallback } from 'react';
import ContactsList from './components/ContactsList';
import TasksList from './components/TasksList';
import { getContacts } from './data/api';

function App() {
  const [contacts, setContacts] = useState([]);
  const [selectedContact, setSelectedContact] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showMobileTasks, setShowMobileTasks] = useState(false);

  // Search and pagination state
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('firstName');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchContacts = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const result = await getContacts({ search, sortBy, page, pageSize: 20 });
      setContacts(result.contacts);
      setTotalPages(result.totalPages);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [search, sortBy, page]);

  useEffect(() => {
    fetchContacts();
  }, [fetchContacts]);

  // Reset to page 1 when search changes
  useEffect(() => {
    setPage(1);
  }, [search]);

  const handleSelectContact = (contact) => {
    setSelectedContact(contact);
    setShowMobileTasks(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="bg-black/30 backdrop-blur-sm border-b border-white/10 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Contact Manager
          </h1>
          <p className="text-gray-400 mt-1">Manage your contacts and tasks</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contacts Panel - Hidden on mobile if tasks are visible */}
          <div className={`bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6 h-[calc(100vh-200px)] flex flex-col ${showMobileTasks ? 'hidden lg:flex' : 'flex'}`}>
            <ContactsList
              contacts={contacts}
              loading={loading}
              error={error}
              selectedContact={selectedContact}
              onSelectContact={handleSelectContact}
              search={search}
              onSearchChange={setSearch}
              sortBy={sortBy}
              onSortChange={setSortBy}
              page={page}
              totalPages={totalPages}
              onPageChange={setPage}
              onRetry={fetchContacts}
            />
          </div>

          {/* Tasks Panel - Hidden on mobile if tasks are NOT visible */}
          <div className={`bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6 h-[calc(100vh-200px)] overflow-y-auto ${showMobileTasks ? 'block' : 'hidden lg:block'}`}>
            <TasksList
              selectedContact={selectedContact}
              onBack={() => setShowMobileTasks(false)}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
