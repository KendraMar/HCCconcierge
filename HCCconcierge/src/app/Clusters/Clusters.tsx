import * as React from 'react';
import {
  Button,
  PageSection,
  Title,
  TextInput,
} from '@patternfly/react-core';
import { Table, Tbody, Td, Th, Thead, Tr } from '@patternfly/react-table';
import {
  FilterIcon,
  EllipsisVIcon,
  RobotIcon,
  PaperPlaneIcon,
  CheckCircleIcon,
  ChevronRightIcon,
  ChevronDownIcon,
} from '@patternfly/react-icons';

// ── Types ──────────────────────────────────────────────────────────────────

interface Cluster {
  id: string;
  name: string;
  status: 'Ready' | 'Updating' | 'Error';
  workspace: string;
  type: string;
  created: string;
}

interface WorkspaceNode {
  id: string;
  label: string;
  children?: WorkspaceNode[];
}

// ── Mock data ──────────────────────────────────────────────────────────────

const clusters: Cluster[] = [
  { id: '1', name: 'dda68b6c-7117-4f6c-9198-08cef3bca8e1', status: 'Ready', workspace: 'Workspace A', type: 'OCP', created: '06 Jun 2024' },
  { id: '2', name: 'dda68b6c-7117-4f6c-9198-08cefABCDEFG', status: 'Ready', workspace: 'Workspace A', type: 'OCP', created: '06 Jun 2024' },
  { id: '3', name: 'dda68b6c-7117-4f6c-9198-08cefZZZZZZZZ', status: 'Ready', workspace: 'Workspace B', type: 'OCP', created: '06 Jun 2024' },
  { id: '4', name: 'dda68b6c-7117-4f6c-9198-08cefYYYYYYYYY', status: 'Ready', workspace: 'Workspace B', type: 'ROSa', created: '06 Jun 2024' },
];

const workspaceTree: WorkspaceNode[] = [
  {
    id: 'default', label: 'Default',
    children: [{ id: 'ungrouped', label: 'Ungrouped hosts' }],
  },
  { id: 'cardiology', label: 'Cardiology' },
  {
    id: 'pediatrics', label: 'Pediatrics',
    children: [
      { id: 'neonatology', label: 'Neonatology' },
      {
        id: 'cardiology-ped', label: 'Cardiology',
        children: [
          {
            id: 'imaging', label: 'Imaging',
            children: [{ id: 'mri', label: 'MRI' }],
          },
        ],
      },
    ],
  },
  { id: 'neurology', label: 'Neurology', children: [] },
  { id: 'surgery', label: 'Surgery', children: [] },
  { id: 'ob-gyn', label: 'Obstetrics and gynecology', children: [] },
  { id: 'emergency', label: 'Emergency Medicine', children: [] },
  { id: 'radiology', label: 'Radiology', children: [] },
];

const usersLosingAccess = ['Kendra', 'Asumi', 'SJ', 'Ryan'];
const usersGainingAccess = [
  { name: 'Ashley', roles: 'OpenShift admin; Cost Management' },
  { name: 'Keith', roles: 'OpenShift Viewer' },
  { name: 'Alec', roles: 'OpenShift Viewer' },
];

// ── WorkspaceTree sub-component ────────────────────────────────────────────

const WorkspaceTreeNode: React.FC<{
  node: WorkspaceNode;
  depth: number;
  selected: string | null;
  expanded: Set<string>;
  onToggle: (id: string) => void;
  onSelect: (node: WorkspaceNode) => void;
}> = ({ node, depth, selected, expanded, onToggle, onSelect }) => {
  const hasChildren = node.children !== undefined;
  const hasVisibleChildren = node.children && node.children.length > 0;
  const isExpanded = expanded.has(node.id);
  const isSelected = selected === node.id;
  const isMRI = node.id === 'mri';
  const isGrayed = node.id === 'surgery' || node.id === 'emergency';

  const handleClick = () => {
    if (hasVisibleChildren) {
      onToggle(node.id);
    } else if (!hasChildren) {
      onSelect(node);
    } else {
      // has children array but empty — just a chevron stub, treat as selectable
      onSelect(node);
    }
  };

  return (
    <div>
      <div
        onClick={handleClick}
        style={{
          display: 'flex',
          alignItems: 'center',
          padding: '7px 12px',
          paddingLeft: `${depth === 0 ? 12 : 12 + depth * 16}px`,
          cursor: 'pointer',
          backgroundColor: isMRI ? '#f0f0f0' : isSelected ? '#e7f1fa' : 'transparent',
          fontSize: '14px',
          color: isGrayed ? '#8a8d90' : isSelected ? '#0066cc' : '#151515',
          userSelect: 'none',
        }}
      >
        {/* Connector line for children */}
        {depth > 0 && (
          <span style={{
            display: 'inline-block',
            width: '1px',
            height: '100%',
            borderLeft: '1px solid #d2d2d2',
            marginRight: '8px',
            alignSelf: 'stretch',
          }} />
        )}
        {hasChildren ? (
          isExpanded && hasVisibleChildren
            ? <ChevronDownIcon style={{ fontSize: '11px', color: '#6a6e73', marginRight: '6px', flexShrink: 0 }} />
            : <ChevronRightIcon style={{ fontSize: '11px', color: '#6a6e73', marginRight: '6px', flexShrink: 0 }} />
        ) : (
          <span style={{ width: '17px', display: 'inline-block', flexShrink: 0 }} />
        )}
        <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {node.id === 'mri' && (
            <span style={{
              display: 'inline-block',
              width: 0, height: 0,
              borderTop: '7px solid transparent',
              borderBottom: '7px solid transparent',
              borderLeft: '12px solid hotpink',
              flexShrink: 0,
            }} />
          )}
          {node.label}
        </span>
      </div>
      {hasVisibleChildren && isExpanded && (
        <div style={{ borderLeft: depth === 0 ? 'none' : 'none' }}>
          {node.children!.map(child => (
            <WorkspaceTreeNode
              key={child.id}
              node={child}
              depth={depth + 1}
              selected={selected}
              expanded={expanded}
              onToggle={onToggle}
              onSelect={onSelect}
            />
          ))}
        </div>
      )}
    </div>
  );
};

// ── Main component ──────────────────────────────────────────────────────────

const Clusters: React.FunctionComponent = () => {
  // Modal state
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [targetCluster, setTargetCluster] = React.useState<Cluster | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = React.useState(false);
  const [selectedWorkspace, setSelectedWorkspace] = React.useState<WorkspaceNode | null>(null);
  const [activeTab, setActiveTab] = React.useState<string | number>('all');

  // Workspace tree expanded state — pre-expand nodes to show MRI path
  const [expandedNodes, setExpandedNodes] = React.useState<Set<string>>(
    new Set(['default', 'pediatrics', 'cardiology-ped', 'imaging'])
  );

  // Virtual Assistant panel state
  const [isVAOpen, setIsVAOpen] = React.useState(false);
  const [chatInput, setChatInput] = React.useState('');
  const [showDisclaimer, setShowDisclaimer] = React.useState(true);

  // Kebab menus — first cluster open by default
  const [openKebab, setOpenKebab] = React.useState<string | null>(clusters[0].id);

  const openModal = (cluster: Cluster) => {
    setTargetCluster(cluster);
    setSelectedWorkspace(null);
    setIsDropdownOpen(true);
    setActiveTab('all');
    setIsVAOpen(false);
    setShowDisclaimer(true);
    setIsModalOpen(true);
    setOpenKebab(null);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTargetCluster(null);
    setSelectedWorkspace(null);
    setIsDropdownOpen(false);
    setIsVAOpen(false);
  };

  const handleWorkspaceSelect = (node: WorkspaceNode) => {
    setSelectedWorkspace(node);
    setIsDropdownOpen(false);
  };

  const toggleNode = (id: string) => {
    setExpandedNodes(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const getWorkspacePath = (node: WorkspaceNode | null): string => {
    if (!node) return '';
    if (node.id === 'mri') return 'Cardiology > Pediatrics > Cardiology > Imaging';
    return '';
  };

  return (
    <div style={{ display: 'flex', height: '100%', position: 'relative' }}>
      {/* ── Main content ── */}
      <div style={{ flex: 1, overflow: 'auto' }}>
        <PageSection>
          <Title headingLevel="h1" size="2xl" style={{ marginBottom: '24px' }}>
            Clusters
          </Title>

          {/* Toolbar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
            <TextInput
              placeholder="Filter by name, ID, workspaces"
              style={{ width: '260px' }}
              aria-label="Filter clusters"
            />
            <Button variant="plain" style={{ border: '1px solid #d2d2d2', borderRadius: '4px', padding: '6px 12px', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', color: '#151515' }}>
              <FilterIcon /> Cluster type ▾
            </Button>
            <Button variant="primary">Create cluster</Button>
            <Button variant="secondary">Register cluster</Button>
            <Button variant="link">View cluster archives</Button>
            <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px' }}>
              <span style={{ width: '36px', height: '20px', borderRadius: '10px', backgroundColor: '#6a6e73', display: 'inline-block', cursor: 'pointer', position: 'relative' }}>
                <span style={{ position: 'absolute', top: '2px', left: '2px', width: '16px', height: '16px', borderRadius: '50%', backgroundColor: '#fff' }} />
              </span>
              View only my clusters
            </div>
          </div>

          {/* Pagination */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '8px', marginBottom: '12px', fontSize: '14px', color: '#6a6e73' }}>
            1 - 15 of 38 ▾ &nbsp;
            <Button variant="plain" style={{ padding: '2px 6px' }}>‹</Button>
            <Button variant="plain" style={{ padding: '2px 6px' }}>›</Button>
          </div>

          {/* Table */}
          <Table aria-label="Clusters table" style={{ border: '1px solid #d2d2d2', borderRadius: '4px' }}>
            <Thead>
              <Tr>
                <Th>Name ↕</Th>
                <Th>Status</Th>
                <Th style={{ color: '#0066cc', cursor: 'pointer' }}>Workspace ↑</Th>
                <Th>Type</Th>
                <Th>Created ↕</Th>
                <Th />
              </Tr>
            </Thead>
            <Tbody>
              {clusters.map((cluster) => (
                <Tr key={cluster.id}>
                  <Td>
                    <a href="#" style={{ color: '#0066cc', textDecoration: 'none', fontSize: '14px' }} onClick={e => e.preventDefault()}>
                      {cluster.name}
                    </a>
                  </Td>
                  <Td>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px' }}>
                      <CheckCircleIcon style={{ color: '#3e8635' }} /> {cluster.status}
                    </span>
                  </Td>
                  <Td style={{ fontSize: '14px' }}>{cluster.workspace}</Td>
                  <Td style={{ fontSize: '14px' }}>{cluster.type}</Td>
                  <Td style={{ fontSize: '14px' }}>{cluster.created}</Td>
                  <Td style={{ position: 'relative', textAlign: 'right' }}>
                    <Button
                      variant="plain"
                      aria-label="Actions"
                      onClick={() => setOpenKebab(openKebab === cluster.id ? null : cluster.id)}
                    >
                      <EllipsisVIcon />
                    </Button>
                    {openKebab === cluster.id && (
                      <div style={{
                        position: 'absolute', right: '8px', top: '36px', zIndex: 200,
                        background: '#fff', border: '1px solid #d2d2d2', borderRadius: '4px',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.15)', minWidth: '180px',
                      }}>
                        <div
                          style={{ padding: '8px 16px', cursor: 'pointer', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}
                          onMouseEnter={e => (e.currentTarget.style.background = '#f0f0f0')}
                          onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                          onClick={() => openModal(cluster)}
                        >
                          {/* Hot pink arrow pointing at this item */}
                          <span style={{
                            display: 'inline-block',
                            width: 0, height: 0,
                            borderTop: '7px solid transparent',
                            borderBottom: '7px solid transparent',
                            borderLeft: '12px solid hotpink',
                            flexShrink: 0,
                          }} />
                          Change workspace
                        </div>
                        <div
                          style={{ padding: '8px 16px', cursor: 'pointer', fontSize: '14px' }}
                          onMouseEnter={e => (e.currentTarget.style.background = '#f0f0f0')}
                          onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                          onClick={() => setOpenKebab(null)}
                        >
                          Edit cluster
                        </div>
                      </div>
                    )}
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </PageSection>
      </div>

      {/* ── Virtual Assistant panel ── */}
      {isVAOpen && (
        <div style={{
          width: '340px',
          borderLeft: '1px solid #d2d2d2',
          display: 'flex',
          flexDirection: 'column',
          background: '#fff',
          flexShrink: 0,
          position: 'relative',
          zIndex: 450,
        }}>
          {/* VA Header */}
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '12px 16px', borderBottom: '1px solid #d2d2d2',
            background: '#fff',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600, fontSize: '16px' }}>
              <RobotIcon style={{ color: '#0066cc' }} />
              Virtual Assistant
            </div>
            <Button variant="plain" onClick={() => setIsVAOpen(false)} aria-label="Close virtual assistant">
              <ChevronDownIcon />
            </Button>
          </div>

          {/* VA Body */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* Disclaimer */}
            {showDisclaimer && (
              <div style={{
                border: '1px solid #0066cc', borderRadius: '4px', padding: '12px',
                background: '#e7f1fa', fontSize: '13px', color: '#151515', position: 'relative',
              }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                  <span style={{ color: '#0066cc', fontWeight: 600, marginTop: '1px' }}>ℹ</span>
                  <div>
                    <strong>You are about to utilize Red Hat's Hybrid Cloud Console virtual assistant chat tool!</strong>
                    <p style={{ margin: '4px 0 0 0' }}>
                      Please do not include any personal information or confidential information in your interaction with the virtual assistant. The tool is intended to assist with general queries. Please see{' '}
                      <a href="#" style={{ color: '#0066cc' }}>Red Hat Terms of use</a> and{' '}
                      <a href="#" style={{ color: '#0066cc' }}>Privacy Statement</a>.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* VA Message */}
            <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
              <div style={{
                width: '32px', height: '32px', borderRadius: '50%', background: '#f0f0f0',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                <RobotIcon style={{ fontSize: '16px', color: '#6a6e73' }} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontWeight: 600, fontSize: '14px' }}>Virtual Assistant</span>
                  <span style={{ fontSize: '12px', color: '#6a6e73' }}>1:30 PM</span>
                </div>
                <p style={{ margin: '0 0 12px 0', fontSize: '14px' }}>
                  Moving asset X from Workspace A to Workspace MRI does the following:
                </p>

                {/* Users losing access */}
                <p style={{ fontWeight: 600, fontSize: '13px', margin: '0 0 6px 0' }}>
                  Users who lose access to this asset
                </p>
                <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '16px', fontSize: '13px' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid #d2d2d2' }}>
                      <th style={{ textAlign: 'left', padding: '6px 8px', fontWeight: 600 }}>Name ↕</th>
                    </tr>
                  </thead>
                  <tbody>
                    {usersLosingAccess.map(name => (
                      <tr key={name} style={{ borderBottom: '1px solid #f0f0f0' }}>
                        <td style={{ padding: '6px 8px' }}>{name}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* Users gaining access */}
                <p style={{ fontWeight: 600, fontSize: '13px', margin: '0 0 6px 0' }}>
                  Users who gain access to this asset and their roles
                </p>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid #d2d2d2' }}>
                      <th style={{ textAlign: 'left', padding: '6px 8px', fontWeight: 600 }}>Name ↕</th>
                      <th style={{ textAlign: 'left', padding: '6px 8px', fontWeight: 600 }}>Roles</th>
                    </tr>
                  </thead>
                  <tbody>
                    {usersGainingAccess.map(u => (
                      <tr key={u.name} style={{ borderBottom: '1px solid #f0f0f0' }}>
                        <td style={{ padding: '6px 8px' }}>{u.name}</td>
                        <td style={{ padding: '6px 8px', color: '#6a6e73' }}>{u.roles}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Chat input */}
          <div style={{ borderTop: '1px solid #d2d2d2', padding: '12px 16px', display: 'flex', gap: '8px', alignItems: 'center' }}>
            <TextInput
              value={chatInput}
              onChange={(_e, val) => setChatInput(val)}
              placeholder="Send a message..."
              aria-label="Chat message input"
              style={{ flex: 1 }}
            />
            <Button variant="plain" aria-label="Send">
              <PaperPlaneIcon style={{ color: '#0066cc' }} />
            </Button>
          </div>
        </div>
      )}

      {/* ── Change workspace dialog ── */}
      {isModalOpen && (
        <>
          {/* Backdrop — full screen, VA panel renders above it via z-index */}
          <div
            style={{
              position: 'fixed', inset: 0,
              zIndex: 400,
              backgroundColor: 'rgba(3, 3, 3, 0.5)',
            }}
            onClick={closeModal}
          />
          {/* Dialog card — fixed, centered in the non-VA area */}
          <div
            style={{
              position: 'fixed',
              top: '120px',
              left: '50%',
              transform: 'translateX(-50%)',
              zIndex: 500, width: '540px', maxWidth: 'calc(100% - 40px)',
              background: '#fff', borderRadius: '8px',
              boxShadow: '0 8px 32px rgba(0,0,0,0.25)',
              overflow: 'visible',
            }}
            onClick={e => e.stopPropagation()}
          >
        <div style={{ padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <Title headingLevel="h2" size="xl" id="change-workspace-title">
              Change workspace
            </Title>
            <Button variant="plain" onClick={closeModal} aria-label="Close dialog" style={{ fontSize: '18px', lineHeight: 1 }}>✕</Button>
          </div>

          {/* Description — only shown before workspace is selected */}
          {!selectedWorkspace && (
            <p style={{ color: '#6a6e73', fontSize: '14px', marginBottom: '20px', lineHeight: '1.5' }}>
              Moving an asset to another workspace may change who is able to access this cluster and their permissions.
              Make sure you review the differences between each workspaces' user groups and roles before clicking Submit.
            </p>
          )}

          {/* Select a Workspace label */}
          <p style={{ fontWeight: 600, fontSize: '14px', marginBottom: '8px' }}>Select a Workspace</p>

          {/* Dropdown trigger + floating panel */}
          <div style={{ position: 'relative', marginBottom: isDropdownOpen ? '0' : '24px' }}>
            <div
              onClick={() => !selectedWorkspace && setIsDropdownOpen(!isDropdownOpen)}
              style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                border: '1px solid #d2d2d2', borderRadius: isDropdownOpen ? '4px 4px 0 0' : '4px',
                padding: '8px 12px',
                cursor: selectedWorkspace ? 'default' : 'pointer',
                fontSize: '14px', background: '#fff', minHeight: '38px',
              }}
            >
              {selectedWorkspace ? (
                <span>
                  <strong>{selectedWorkspace.label}</strong>
                  {getWorkspacePath(selectedWorkspace) && (
                    <span style={{ color: '#6a6e73', marginLeft: '8px', fontSize: '13px' }}>
                      {getWorkspacePath(selectedWorkspace)}
                    </span>
                  )}
                </span>
              ) : (
                <span style={{ color: '#6a6e73' }}>Type or click to select a workspace</span>
              )}
              <ChevronDownIcon style={{ color: '#6a6e73' }} />
            </div>

            {/* Floating dropdown — absolutely positioned, floats outside dialog bounds */}
            {isDropdownOpen && (
              <div style={{
                position: 'absolute', top: '100%', left: 0, right: 0,
                zIndex: 600,
                border: '1px solid #d2d2d2', borderTop: 'none',
                borderRadius: '0 0 4px 4px',
                background: '#fff',
                maxHeight: '340px', overflowY: 'auto',
                boxShadow: '0 6px 20px rgba(0,0,0,0.15)',
              }}>
                {/* Tabs */}
                <div style={{ display: 'flex', borderBottom: '1px solid #d2d2d2', position: 'sticky', top: 0, background: '#fff', zIndex: 1 }}>
                  {(['Recents', 'All'] as const).map(tab => (
                    <div
                      key={tab}
                      onClick={e => { e.stopPropagation(); setActiveTab(tab.toLowerCase()); }}
                      style={{
                        padding: '10px 20px', cursor: 'pointer', fontSize: '14px',
                        fontWeight: activeTab === tab.toLowerCase() ? 600 : 400,
                        borderBottom: activeTab === tab.toLowerCase() ? '2px solid #0066cc' : '2px solid transparent',
                        color: activeTab === tab.toLowerCase() ? '#0066cc' : '#151515',
                      }}
                    >
                      {tab}
                    </div>
                  ))}
                </div>

                {/* Tree */}
                <div style={{ padding: '4px 0' }}>
                  {workspaceTree.map(node => (
                    <WorkspaceTreeNode
                      key={node.id}
                      node={node}
                      depth={0}
                      selected={null}
                      expanded={expandedNodes}
                      onToggle={toggleNode}
                      onSelect={handleWorkspaceSelect}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* State 3: impact summary after workspace selected */}
          {selectedWorkspace && (
            <div style={{ marginBottom: '24px' }}>
              <p style={{ fontSize: '14px', margin: '0', lineHeight: '1.6' }}>
                This action will move{' '}
                <strong>Cluster X</strong> from{' '}
                <strong>Workspace A</strong> to{' '}
                <strong>Workspace {selectedWorkspace.label}</strong>.
              </p>
              <p style={{ fontSize: '14px', margin: '8px 0 0 0', lineHeight: '1.6', color: '#151515' }}>
                You can see how this change will impact your users by clicking Review first.{' '}
                <span style={{ color: '#0066cc', cursor: 'pointer' }}>★</span>
              </p>
            </div>
          )}

          {/* Action buttons */}
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <Button variant="primary" isDisabled={!selectedWorkspace}>Submit</Button>
            {selectedWorkspace && (
              <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{
                  display: 'inline-block',
                  width: 0, height: 0,
                  borderTop: '7px solid transparent',
                  borderBottom: '7px solid transparent',
                  borderLeft: '12px solid hotpink',
                  flexShrink: 0,
                }} />
                <Button
                  variant="secondary"
                  onClick={() => {
                    setIsVAOpen(true);
                    setShowDisclaimer(true);
                  }}
                >
                  Review
                </Button>
              </span>
            )}
            <Button variant="link" onClick={closeModal}>Cancel</Button>
          </div>
        </div>
          </div>
        </>
      )}

      {/* Backdrop to close kebab menus */}
      {openKebab && (
        <div
          style={{ position: 'fixed', inset: 0, zIndex: 100 }}
          onClick={() => setOpenKebab(null)}
        />
      )}
    </div>
  );
};

export { Clusters };
