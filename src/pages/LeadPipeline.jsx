import React, { useState } from 'react';
import { 
  DndContext, 
  closestCorners, 
  KeyboardSensor, 
  PointerSensor, 
  useSensor, 
  useSensors,
  DragOverlay,
  defaultDropAnimationSideEffects
} from '@dnd-kit/core';
import { 
  arrayMove, 
  SortableContext, 
  sortableKeyboardCoordinates, 
  verticalListSortingStrategy,
  useSortable
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { 
  MoreHorizontal, 
  Plus, 
  User, 
  Phone, 
  Tag, 
  ChevronRight,
  GripVertical,
  Car,
  Filter,
  Calendar,
  Kanban
} from 'lucide-react';
import { mockLeads, LEAD_STATUS } from '../data/mockData';

const PipelineColumn = ({ id, title, leads, color }) => {
  return (
    <div style={{ 
      flex: 1, 
      minWidth: '320px', 
      background: 'var(--bg-tertiary)', 
      borderRadius: '20px', 
      padding: '20px',
      display: 'flex',
      flexDirection: 'column',
      gap: '20px',
      border: '1.5px solid var(--border-color)',
      height: 'fit-content',
      maxHeight: '100%'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '4px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: color, boxShadow: `0 0 8px ${color}` }}></div>
          <h3 style={{ fontSize: '13px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-primary)' }}>
            {title}
          </h3>
          <span style={{ 
            background: 'white', 
            color: 'var(--text-secondary)', 
            fontSize: '11px', 
            fontWeight: '800', 
            padding: '4px 10px', 
            borderRadius: '8px',
            border: '1px solid var(--border-color)'
          }}>
            {leads.length}
          </span>
        </div>
        <button style={{ color: 'var(--text-tertiary)', background: 'transparent' }}>
          <MoreHorizontal size={18} />
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', overflowY: 'auto' }}>
        <SortableContext items={leads.map(l => l.id)} strategy={verticalListSortingStrategy}>
          {leads.map(lead => (
            <SortableLeadCard key={lead.id} lead={lead} />
          ))}
        </SortableContext>
      </div>

      <button style={{ 
        width: '100%', 
        padding: '14px', 
        background: 'white', 
        border: '1.5px dashed var(--border-color)', 
        color: 'var(--text-secondary)', 
        fontSize: '13px', 
        fontWeight: '700',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '10px',
        borderRadius: '14px',
        transition: 'all 0.2s'
      }} className="add-lead-btn">
        <Plus size={18} strokeWidth={2.5} />
        Add Lead to {title.split(' ')[0]}
      </button>

      <style>{`
        .add-lead-btn:hover {
          background: var(--bg-secondary);
          border-color: var(--accent-primary);
          color: var(--accent-primary);
          border-style: solid;
        }
      `}</style>
    </div>
  );
};

const SortableLeadCard = ({ lead }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: lead.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.3 : 1,
    zIndex: isDragging ? 2 : 1,
  };

  return (
    <div 
      ref={setNodeRef} 
      style={style} 
      {...attributes} 
      {...listeners}
      className="card lead-pipeline-card"
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ background: 'var(--accent-soft)', color: 'var(--accent-primary)', padding: '4px 8px', borderRadius: '6px', fontSize: '10px', fontWeight: '800', textTransform: 'uppercase' }}>
            {lead.carInterest}
          </div>
        </div>
        {lead.priority === 'High' && (
          <div style={{ 
            background: 'rgba(225, 29, 72, 0.1)', 
            color: 'var(--accent-primary)', 
            fontSize: '9px', 
            fontWeight: '900', 
            padding: '2px 6px', 
            borderRadius: '4px',
            border: '1px solid rgba(225, 29, 72, 0.2)'
          }}>HOT</div>
        )}
      </div>

      <h4 style={{ fontSize: '15px', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '6px' }}>{lead.name}</h4>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: 'var(--text-secondary)', fontWeight: '500', marginBottom: '16px' }}>
        <Phone size={14} color="var(--text-tertiary)" strokeWidth={2.5} />
        {lead.phone}
      </div>

      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        paddingTop: '14px', 
        borderTop: '1px solid var(--border-color)' 
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ 
            width: '28px', 
            height: '28px', 
            borderRadius: '8px', 
            background: 'var(--bg-tertiary)', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            border: '1px solid var(--border-color)'
          }}>
            <User size={14} color="var(--text-secondary)" strokeWidth={2.5} />
          </div>
          <span style={{ fontSize: '12px', color: 'var(--text-primary)', fontWeight: '700' }}>{lead.assignedTo.split(' ')[0]}</span>
        </div>
        <div style={{ fontSize: '11px', color: 'var(--text-tertiary)', fontWeight: '600', textTransform: 'uppercase' }}>{lead.source.split(' ')[0]}</div>
      </div>

      <style>{`
        .lead-pipeline-card {
          padding: 18px;
          cursor: grab;
          transition: border-color 0.2s, box-shadow 0.2s, transform 0.2s;
          user-select: none;
          box-shadow: 0 1px 2px rgba(0,0,0,0.05);
        }
        .lead-pipeline-card:active {
          cursor: grabbing;
        }
        .lead-pipeline-card:hover {
          border-color: var(--accent-primary);
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
          transform: translateY(-2px);
        }
      `}</style>
    </div>
  );
};

const LeadPipeline = () => {
  const [leads, setLeads] = useState(mockLeads);
  const [activeId, setActiveId] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const columns = [
    { id: LEAD_STATUS.NEW, title: 'Incoming', color: 'var(--status-new)' },
    { id: LEAD_STATUS.CONTACTED, title: 'Engagement', color: 'var(--status-contacted)' },
    { id: LEAD_STATUS.INTERESTED, title: 'Qualified', color: 'var(--status-interested)' },
    { id: LEAD_STATUS.TEST_DRIVE, title: 'Drive Booked', color: 'var(--status-test-drive)' },
    { id: LEAD_STATUS.NEGOTIATION, title: 'Negotiation', color: 'var(--status-negotiation)' },
    { id: LEAD_STATUS.WON, title: 'Converted', color: 'var(--status-won)' },
    { id: LEAD_STATUS.LOST, title: 'Archived', color: 'var(--status-lost)' },
  ];

  const handleDragStart = (event) => {
    setActiveId(event.active.id);
  };

  const handleDragOver = (event) => {
    const { active, over } = event;
    if (!over) return;

    const activeLead = leads.find(l => l.id === active.id);
    const overId = over.id;

    // Check if dragging over a column or another card
    const isOverColumn = columns.some(col => col.id === overId);
    let newStatus = overId;

    if (!isOverColumn) {
      const overLead = leads.find(l => l.id === overId);
      if (overLead) newStatus = overLead.status;
    }

    if (activeLead.status !== newStatus) {
      setLeads(prev => prev.map(l => 
        l.id === active.id ? { ...l, status: newStatus } : l
      ));
    }
  };

  const handleDragEnd = (event) => {
    setActiveId(null);
  };

  const activeLead = activeId ? leads.find(l => l.id === activeId) : null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', height: 'calc(100vh - 140px)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
           <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
             <Kanban size={20} color="var(--accent-primary)" strokeWidth={2.5} />
             <span style={{ color: 'var(--accent-primary)', fontWeight: '800', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px' }}>Process Management</span>
          </div>
          <h1 style={{ fontSize: '32px', fontWeight: '800', letterSpacing: '-1px', color: 'var(--text-primary)' }}>Deal Stages</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '15px', fontWeight: '500' }}>Streamline lead conversion with automated stage tracking.</p>
        </div>
        
        <div style={{ display: 'flex', gap: '16px', background: 'white', padding: '6px', borderRadius: '14px', border: '1.5px solid var(--border-color)' }}>
          <button style={{ background: 'var(--accent-soft)', color: 'var(--accent-primary)', padding: '10px 18px', borderRadius: '10px', fontSize: '14px', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Car size={18} strokeWidth={2.5} />
            Board View
          </button>
          <button style={{ background: 'transparent', color: 'var(--text-secondary)', padding: '10px 18px', fontSize: '14px', fontWeight: '700' }}>
            List Analytics
          </button>
        </div>
      </div>

      <div style={{ 
        flex: 1, 
        overflowX: 'auto', 
        display: 'flex', 
        gap: '24px', 
        paddingBottom: '24px',
        scrollbarWidth: 'thin'
      }}>
        <DndContext 
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
        >
          {columns.map(column => (
            <PipelineColumn 
              key={column.id}
              id={column.id}
              title={column.title}
              leads={leads.filter(l => l.status === column.id)}
              color={column.color}
            />
          ))}

          <DragOverlay dropAnimation={{
            sideEffects: defaultDropAnimationSideEffects({
              styles: {
                active: {
                  opacity: '0.4',
                },
              },
            }),
          }}>
            {activeId ? (
              <div className="card" style={{ 
                padding: '20px', 
                width: '100%', 
                minWidth: '280px',
                border: '2px solid var(--accent-primary)',
                boxShadow: '0 20px 25px -5px rgba(225, 29, 72, 0.2)',
                background: 'white',
                transform: 'rotate(2deg)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                  <div style={{ background: 'var(--accent-soft)', color: 'var(--accent-primary)', padding: '4px 8px', borderRadius: '6px', fontSize: '9px', fontWeight: '900' }}>{activeLead.carInterest}</div>
                </div>
                <h4 style={{ fontSize: '15px', fontWeight: '800', marginBottom: '4px', color: 'var(--text-primary)' }}>{activeLead.name}</h4>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)', fontWeight: '500' }}>{activeLead.phone}</div>
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      </div>
    </div>
  );
};

export default LeadPipeline;
