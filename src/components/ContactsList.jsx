import { useState, useEffect } from 'react';

function ContactsList({
    contacts,
    loading,
    error,
    selectedContact,
    onSelectContact,
    search,
    onSearchChange,
    sortBy,
    onSortChange,
    page,
    totalPages,
    onPageChange,
    onRetry
}) {
    const [searchInput, setSearchInput] = useState(search);

    // Debounce search - wait 300ms after typing stops
    useEffect(() => {
        const timer = setTimeout(() => {
            onSearchChange(searchInput);
        }, 300);
        return () => clearTimeout(timer);
    }, [searchInput, onSearchChange]);

    // Handle keyboard navigation
    const handleKeyDown = (e, contact) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelectContact(contact);
        }
    };

    return (
        <div className="flex flex-col h-full">
            <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <span className="text-2xl">👥</span> Contacts ({contacts.length > 0 ? '10k+' : '0'})
            </h2>

            {/* Search and Sort Controls */}
            <div className="flex flex-col sm:flex-row gap-3 mb-4 flex-shrink-0">
                <input
                    type="text"
                    placeholder="Search contacts..."
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    aria-label="Search contacts"
                />
                <select
                    value={sortBy}
                    onChange={(e) => onSortChange(e.target.value)}
                    className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                    aria-label="Sort contacts"
                >
                    <option value="firstName" className="bg-slate-800">First Name</option>
                    <option value="lastName" className="bg-slate-800">Last Name</option>
                    <option value="createdAt" className="bg-slate-800">Date Added</option>
                </select>
            </div>

            {/* Error State */}
            {error && (
                <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-4 mb-4 flex-shrink-0">
                    <p className="text-red-300 mb-2">❌ {error}</p>
                    <button
                        onClick={onRetry}
                        className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
                    >
                        Try Again
                    </button>
                </div>
            )}

            {/* Loading State */}
            {loading && (
                <div className="flex items-center justify-center py-12 flex-1">
                    <div className="animate-spin rounded-full h-8 w-8 border-2 border-purple-500 border-t-transparent"></div>
                    <span className="ml-3 text-gray-400">Loading contacts...</span>
                </div>
            )}

            {/* Empty State */}
            {!loading && !error && contacts.length === 0 && (
                <div className="text-center py-12 flex-1">
                    <span className="text-4xl mb-4 block">🔍</span>
                    <p className="text-gray-400">No contacts found</p>
                    {search && (
                        <button
                            onClick={() => {
                                setSearchInput('');
                                onSearchChange('');
                            }}
                            className="mt-2 text-purple-400 hover:text-purple-300"
                        >
                            Clear search
                        </button>
                    )}
                </div>
            )}

            {/* Contacts List */}
            {!loading && !error && contacts.length > 0 && (
                <div className="flex-1 overflow-y-auto min-h-0 mb-4 pr-2 custom-scrollbar">
                    <ul className="space-y-2" role="listbox" aria-label="Contacts list">
                        {contacts.map((contact) => (
                            <li
                                key={contact.id}
                                role="option"
                                aria-selected={selectedContact?.id === contact.id}
                                tabIndex={0}
                                onClick={() => onSelectContact(contact)}
                                onKeyDown={(e) => handleKeyDown(e, contact)}
                                className={`p-4 rounded-lg cursor-pointer transition-all duration-200 ${selectedContact?.id === contact.id
                                        ? 'bg-purple-500/30 border border-purple-500/50'
                                        : 'bg-white/5 border border-transparent hover:bg-white/10 hover:border-white/20'
                                    }`}
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-semibold flex-shrink-0">
                                        {contact.firstName[0]}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-white font-medium truncate">
                                            {contact.firstName} {contact.lastName}
                                        </p>
                                        <p className="text-gray-400 text-sm truncate">{contact.email}</p>
                                    </div>
                                    <span className="text-xs text-gray-500 hidden sm:block truncate max-w-[100px]">{contact.company}</span>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {/* Pagination - Fixed at bottom */}
            {!loading && !error && contacts.length > 0 && (
                <div className="flex items-center justify-between flex-shrink-0 pt-2 border-t border-white/10">
                    <button
                        onClick={() => onPageChange(page - 1)}
                        disabled={page === 1}
                        className="px-4 py-2 bg-white/10 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/20 transition-colors"
                        aria-label="Previous page"
                    >
                        ← Prev
                    </button>
                    <span className="text-gray-400 text-sm">
                        Page {page} of {totalPages}
                    </span>
                    <button
                        onClick={() => onPageChange(page + 1)}
                        disabled={page === totalPages}
                        className="px-4 py-2 bg-white/10 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/20 transition-colors"
                        aria-label="Next page"
                    >
                        Next →
                    </button>
                </div>
            )}
        </div>
    );
}

export default ContactsList;
