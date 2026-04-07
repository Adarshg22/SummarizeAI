import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import toast from 'react-hot-toast';
import { 
  FileText, 
  History, 
  Plus, 
  Calendar, 
  Download, 
  Trash2, 
  ExternalLink,
  ChevronRight,
  Clock
} from 'lucide-react';
import { Link } from 'react-router-dom';

const ExpandableText = ({ text }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const isLong = text.length > 250;

  return (
    <div>
      <p className={`text-slate-700 leading-relaxed ${!isExpanded && isLong ? 'line-clamp-2' : ''}`}>
        {text}
      </p>
      {isLong && (
        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-primary-600 font-bold text-sm mt-3 flex items-center gap-1 hover:text-primary-700 transition-colors"
        >
          {isExpanded ? 'Show Less' : 'Read Full Summary'}
          <ChevronRight className={`transition-transform ${isExpanded ? 'rotate-[270deg]' : 'rotate-90'}`} size={16} />
        </button>
      )}
    </div>
  );
};

const Dashboard = () => {
  const [summaries, setSummaries] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    fetchSummaries();
  }, []);

  const fetchSummaries = async () => {
    try {
      const { data } = await api.get('/summary');
      setSummaries(data);
    } catch (error) {
      toast.error('Failed to load history');
    } finally {
      setLoading(false);
    }
  };

  const deleteSummary = async (id) => {
    if (!window.confirm('Are you sure you want to delete this summary?')) return;
    try {
      await api.delete(`/summary/${id}`);
      setSummaries(summaries.filter(s => s._id !== id));
      toast.success('Deleted successfully');
    } catch (error) {
      toast.error('Delete failed');
    }
  };

  const downloadTxt = (summary) => {
    const element = document.createElement("a");
    const file = new Blob([
      `Title: Summary - ${new Date(summary.createdAt).toLocaleDateString()}\n`,
      `Type: ${summary.type}\n`,
      `Tone: ${summary.tone || 'N/A'}\n`,
      `Language: ${summary.language || 'N/A'}\n`,
      `Format: ${summary.format || 'N/A'}\n`,
      `Keywords: ${summary.keywords ? summary.keywords.join(', ') : 'N/A'}\n`,
      `Source: ${summary.sourceType}\n`,
      `--------------------------------------------------\n\n`,
      `Summary:\n${summary.summary}\n\n`,
      `--------------------------------------------------\n\n`,
      `Original Text Length: ${summary.originalText.length} characters`
    ], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = `summary_${summary._id}.txt`;
    document.body.appendChild(element);
    element.click();
    toast.success('Summary downloaded!');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Welcome, {user?.name}!</h1>
          <p className="text-slate-500 mt-1">Manage your summaries and history.</p>
        </div>
        <Link 
          to="/summarize" 
          className="bg-indigo-600 text-white px-6 py-3 rounded-xl hover:bg-indigo-700 transition-all font-bold flex items-center gap-2 w-full md:w-auto justify-center shadow-lg"
        >
          <Plus size={20} />
          New Summary
        </Link>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="w-10 h-10 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
        </div>
      ) : summaries.length === 0 ? (
        <div className="bg-white rounded-3xl p-20 text-center border border-slate-100 shadow-sm">
          <div className="bg-primary-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <FileText size={40} className="text-primary-600" />
          </div>
          <h3 className="text-2xl font-bold text-slate-800">No summaries yet</h3>
          <p className="text-slate-500 mt-2 mb-8 max-w-md mx-auto">
            You haven't generated any summaries yet. Upload a document or paste text to get started!
          </p>
          <Link to="/summarize" className="btn-primary">
            Generate your first summary
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="px-6 py-4 bg-slate-50/80 border-b border-slate-200 flex items-center gap-2">
              <History size={18} className="text-slate-600" />
              <h2 className="font-semibold text-slate-900 uppercase tracking-wider text-xs">Recent History</h2>
            </div>
            <div className="divide-y divide-slate-100">
              {summaries.map((s) => (
                <div key={s._id} className="p-6 hover:bg-slate-50 transition-colors">
                  <div className="flex flex-col lg:flex-row justify-between lg:items-start gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-3 mb-4">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                          s.type === 'Short' ? 'bg-orange-100 text-orange-700' :
                          s.type === 'Medium' ? 'bg-blue-100 text-blue-700' :
                          'bg-purple-100 text-purple-700'
                        }`}>
                          {s.type}
                        </span>
                        
                        <span className="bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                          {s.language || 'English'}
                        </span>

                        <span className="bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                          {s.tone || 'Professional'}
                        </span>

                        <div className="flex items-center text-slate-400 text-xs">
                          <Calendar size={12} className="mr-1" />
                          {new Date(s.createdAt).toLocaleDateString()}
                        </div>
                      </div>

                      {s.keywords && s.keywords.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-3">
                          {s.keywords.map((kw, i) => (
                            <span key={i} className="text-[10px] font-bold text-indigo-500">
                              #{kw.toLowerCase()}
                            </span>
                          ))}
                        </div>
                      )}
                      
                      <ExpandableText text={s.summary} />
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button 
                        onClick={() => downloadTxt(s)}
                        className="p-2 text-slate-500 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-all"
                        title="Download as TXT"
                      >
                        <Download size={20} />
                      </button>
                      <button 
                        onClick={() => deleteSummary(s._id)}
                        className="p-2 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                        title="Delete"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
