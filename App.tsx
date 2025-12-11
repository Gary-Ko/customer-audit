import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import AuditTable from './components/AuditTable';
import AuditDetail from './components/AuditDetail';
import { MOCK_AUDIT_DATA, SIDEBAR_MENU_ITEMS } from './constants';

const App: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentView, setCurrentView] = useState<'list' | 'detail'>('list');
  const [selectedAuditId, setSelectedAuditId] = useState<number | null>(null);

  const handleViewDetail = (id: number) => {
    setSelectedAuditId(id);
    setCurrentView('detail');
  };

  const handleBackToList = () => {
    setCurrentView('list');
    setSelectedAuditId(null);
  };

  // Get selected record if in detail view
  const selectedRecord = selectedAuditId 
    ? MOCK_AUDIT_DATA.find(r => r.id === selectedAuditId) 
    : undefined;

  return (
    <div className="flex min-h-screen bg-[#f3f4f6]">
      {/* Sidebar */}
      <Sidebar items={SIDEBAR_MENU_ITEMS} />
      
      {/* Mobile Sidebar Overlay (Simplified for this demo) */}
      {sidebarOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden" onClick={() => setSidebarOpen(false)}>
              <div className="w-64 h-full bg-white shadow-xl" onClick={e => e.stopPropagation()}>
                  <div className="p-4">Menu Placeholder</div>
              </div>
          </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        
        <main className="flex-1 p-6 overflow-y-auto">
          {currentView === 'list' ? (
            <>
              <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-800">客户审核</h1>
              </div>
              <div className="flex-1">
                 <AuditTable data={MOCK_AUDIT_DATA} onViewDetail={handleViewDetail} />
              </div>
            </>
          ) : (
            <div className="flex-1 h-full">
              {/* If we're on detail view, render AuditDetail. 
                  We update the header breadcrumb visually in the Header component in a real app, 
                  but for now the Back button in AuditDetail handles navigation. 
              */}
              <AuditDetail onBack={handleBackToList} record={selectedRecord} />
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
