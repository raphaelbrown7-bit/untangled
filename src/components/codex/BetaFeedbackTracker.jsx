import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Button } from "@/components/ui/button";
import { Plus, Pencil, Trash2, Filter } from 'lucide-react';
import FeedbackForm from '@/components/codex/FeedbackForm';
import FeedbackCard from '@/components/codex/FeedbackCard';

const PRIORITY_ORDER = { Critical: 0, High: 1, Medium: 2, Low: 3 };
const STATUS_ORDER = { Open: 0, 'In Review': 1, Fixed: 2, Deferred: 3 };

export default function BetaFeedbackTracker() {
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterOwner, setFilterOwner] = useState('all');

  const queryClient = useQueryClient();

  const { data: feedbacks = [], isLoading } = useQuery({
    queryKey: ['betaFeedback'],
    queryFn: () => base44.entities.BetaFeedback.list('-created_date'),
  });

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.BetaFeedback.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['betaFeedback'] });
      setShowForm(false);
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.BetaFeedback.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['betaFeedback'] });
      setShowForm(false);
      setEditing(null);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.BetaFeedback.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['betaFeedback'] }),
  });

  const filtered = feedbacks
    .filter((f) => filterStatus === 'all' || f.status === filterStatus)
    .filter((f) => filterOwner === 'all' || f.owner === filterOwner)
    .sort((a, b) => {
      const pDiff = (PRIORITY_ORDER[a.priority] ?? 99) - (PRIORITY_ORDER[b.priority] ?? 99);
      if (pDiff !== 0) return pDiff;
      return (STATUS_ORDER[a.status] ?? 99) - (STATUS_ORDER[b.status] ?? 99);
    });

  const handleSubmit = (data) => {
    if (editing) {
      updateMutation.mutate({ id: editing.id, data });
    } else {
      createMutation.mutate(data);
    }
  };

  const handleEdit = (feedback) => {
    setEditing(feedback);
    setShowForm(true);
  };

  const owners = [...new Set(feedbacks.map((f) => f.owner).filter(Boolean))];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-light text-white mb-1">Beta Feedback Tracker</h2>
          <p className="text-sm" style={{ color: 'rgba(255,255,255,0.42)' }}>
            {filtered.length} items · {feedbacks.filter((f) => f.status === 'Open').length} open
          </p>
        </div>
        <Button
          onClick={() => { setEditing(null); setShowForm(!showForm); }}
          className="gap-2"
          style={{ background: '#8C5AFF', color: 'white', borderRadius: '0.75rem' }}
        >
          <Plus size={15} />
          New Feedback
        </Button>
      </div>

      {/* Filters */}
      <div className="flex gap-3 flex-wrap">
        <div className="flex items-center gap-2">
          <Filter size={13} style={{ color: 'rgba(255,255,255,0.35)' }} />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="text-sm rounded-lg px-3 py-1.5"
            style={{ background: 'rgba(12,12,28,0.88)', border: '1px solid rgba(140,90,255,0.18)', color: 'rgba(255,255,255,0.7)' }}
          >
            <option value="all">All Status</option>
            <option value="Open">Open</option>
            <option value="In Review">In Review</option>
            <option value="Fixed">Fixed</option>
            <option value="Deferred">Deferred</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={filterOwner}
            onChange={(e) => setFilterOwner(e.target.value)}
            className="text-sm rounded-lg px-3 py-1.5"
            style={{ background: 'rgba(12,12,28,0.88)', border: '1px solid rgba(140,90,255,0.18)', color: 'rgba(255,255,255,0.7)' }}
          >
            <option value="all">All Owners</option>
            {owners.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Form */}
      {showForm && (
        <FeedbackForm
          initial={editing}
          onSubmit={handleSubmit}
          onCancel={() => { setShowForm(false); setEditing(null); }}
        />
      )}

      {/* List */}
      {isLoading ? (
        <p className="text-sm" style={{ color: 'rgba(255,255,255,0.35)' }}>Loading feedback...</p>
      ) : filtered.length === 0 ? (
        <p className="text-sm" style={{ color: 'rgba(255,255,255,0.35)' }}>
          No feedback yet. Add the first entry.
        </p>
      ) : (
        <div className="space-y-3">
          {filtered.map((fb) => (
            <FeedbackCard
              key={fb.id}
              feedback={fb}
              onEdit={() => handleEdit(fb)}
              onDelete={() => deleteMutation.mutate(fb.id)}
              onStatusChange={(status) => updateMutation.mutate({ id: fb.id, data: { ...fb, status } })}
            />
          ))}
        </div>
      )}
    </div>
  );
}