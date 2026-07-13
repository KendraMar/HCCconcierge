import * as React from 'react';
import {
  Breadcrumb,
  BreadcrumbItem,
  Button,
  Card,
  CardBody,
  CardHeader,
  Content,
  Divider,
  Dropdown,
  DropdownItem,
  DropdownList,
  Flex,
  FlexItem,
  Label,
  MenuToggle,
  PageSection,
  SearchInput,
  Title,
  Badge,
  Spinner,
  EmptyState,
  EmptyStateBody,
  EmptyStateVariant,
  Tab,
  TabTitleText,
  Tabs
} from '@patternfly/react-core';
import { Table, Tbody, Td, Th, Thead, Tr } from '@patternfly/react-table';
import {
  ExternalLinkAltIcon,
  FilterIcon,
  SyncIcon,
  ChevronDownIcon
} from '@patternfly/react-icons';

interface JiraIssue {
  key: string;
  summary: string;
  status: string;
  priority: string;
  assignee: string;
  updated: string;
  created: string;
  issuetype: string;
  sprint: string;
  url?: string;
}

interface Quarter {
  label: string;
  value: string;
  startDate: Date;
  endDate: Date;
}

// Generate quarter options for the current and surrounding years
function getQuarterOptions(): Quarter[] {
  const now = new Date();
  const currentYear = now.getFullYear();
  const quarters: Quarter[] = [];

  for (let year = currentYear - 1; year <= currentYear + 1; year++) {
    quarters.push(
      { label: `Q1 ${year}`, value: `Q1-${year}`, startDate: new Date(year, 0, 1), endDate: new Date(year, 2, 31) },
      { label: `Q2 ${year}`, value: `Q2-${year}`, startDate: new Date(year, 3, 1), endDate: new Date(year, 5, 30) },
      { label: `Q3 ${year}`, value: `Q3-${year}`, startDate: new Date(year, 6, 1), endDate: new Date(year, 8, 30) },
      { label: `Q4 ${year}`, value: `Q4-${year}`, startDate: new Date(year, 9, 1), endDate: new Date(year, 11, 31) }
    );
  }

  return quarters;
}

// Check if a date string falls within a quarter's date range
function isDateInQuarter(dateStr: string, quarter: Quarter): boolean {
  if (!dateStr) return false;
  const date = new Date(dateStr);
  return date >= quarter.startDate && date <= quarter.endDate;
}

// Check if a story has any date within the given quarter
function issueHasDateInQuarter(issue: JiraIssue, quarter: Quarter): boolean {
  return isDateInQuarter(issue.created, quarter) || isDateInQuarter(issue.updated, quarter);
}

const JIRA: React.FunctionComponent = () => {
  const [issues, setIssues] = React.useState<JiraIssue[]>([]);
  const [searchValue, setSearchValue] = React.useState('');
  const [statusFilter, setStatusFilter] = React.useState<string>('all');
  const [priorityFilter, setPriorityFilter] = React.useState<string>('all');
  const [quarterFilter, setQuarterFilter] = React.useState<string>('all');
  const [isStatusDropdownOpen, setIsStatusDropdownOpen] = React.useState(false);
  const [isPriorityDropdownOpen, setIsPriorityDropdownOpen] = React.useState(false);
  const [isQuarterDropdownOpen, setIsQuarterDropdownOpen] = React.useState(false);
  const [activeSprintTab, setActiveSprintTab] = React.useState<string | number>(0);
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const quarterOptions = React.useMemo(() => getQuarterOptions(), []);

  // Mock data with sprint assignments and dates spanning multiple quarters
  const mockIssues: JiraIssue[] = [
    {
      key: 'CPUX-6501',
      summary: 'Design agent evaluation framework',
      status: 'Done',
      priority: 'High',
      assignee: 'Kendra Marchant',
      updated: '2025-02-14',
      created: '2025-01-13',
      issuetype: 'Story',
      sprint: 'HCC Sprint 45',
      url: 'https://redhat.atlassian.net/browse/CPUX-6501'
    },
    {
      key: 'CPUX-6502',
      summary: 'Create evaluation scoring rubric',
      status: 'Done',
      priority: 'Medium',
      assignee: 'Kendra Marchant',
      updated: '2025-02-20',
      created: '2025-01-27',
      issuetype: 'Task',
      sprint: 'HCC Sprint 45',
      url: 'https://redhat.atlassian.net/browse/CPUX-6502'
    },
    {
      key: 'CPUX-6510',
      summary: 'Conduct usability testing on settings flow',
      status: 'Done',
      priority: 'High',
      assignee: 'Kendra Marchant',
      updated: '2025-03-07',
      created: '2025-02-10',
      issuetype: 'Story',
      sprint: 'HCC Sprint 46',
      url: 'https://redhat.atlassian.net/browse/CPUX-6510'
    },
    {
      key: 'CPUX-6515',
      summary: 'Document IAM onboarding patterns',
      status: 'Done',
      priority: 'Medium',
      assignee: 'Kendra Marchant',
      updated: '2025-03-14',
      created: '2025-02-24',
      issuetype: 'Task',
      sprint: 'HCC Sprint 46',
      url: 'https://redhat.atlassian.net/browse/CPUX-6515'
    },
    {
      key: 'CPUX-6520',
      summary: 'Redesign notification preferences page',
      status: 'Done',
      priority: 'High',
      assignee: 'Kendra Marchant',
      updated: '2025-03-28',
      created: '2025-03-10',
      issuetype: 'Story',
      sprint: 'HCC Sprint 47',
      url: 'https://redhat.atlassian.net/browse/CPUX-6520'
    },
    {
      key: 'CPUX-6523',
      summary: 'Update PatternFly components to v6',
      status: 'In Progress',
      priority: 'Medium',
      assignee: 'Kendra Marchant',
      updated: '2025-04-02',
      created: '2025-03-17',
      issuetype: 'Task',
      sprint: 'HCC Sprint 47',
      url: 'https://redhat.atlassian.net/browse/CPUX-6523'
    },
    {
      key: 'CPUX-6530',
      summary: 'Design workspace collaboration features',
      status: 'In Progress',
      priority: 'High',
      assignee: 'Kendra Marchant',
      updated: '2025-04-18',
      created: '2025-04-07',
      issuetype: 'Story',
      sprint: 'HCC Sprint 48',
      url: 'https://redhat.atlassian.net/browse/CPUX-6530'
    },
    {
      key: 'CPUX-6532',
      summary: 'Accessibility audit for dashboard',
      status: 'To Do',
      priority: 'High',
      assignee: 'Kendra Marchant',
      updated: '2025-04-22',
      created: '2025-04-14',
      issuetype: 'Story',
      sprint: 'HCC Sprint 48',
      url: 'https://redhat.atlassian.net/browse/CPUX-6532'
    },
    {
      key: 'CPUX-6535',
      summary: 'Create service accounts management mockups',
      status: 'To Do',
      priority: 'Medium',
      assignee: 'Kendra Marchant',
      updated: '2025-04-25',
      created: '2025-04-21',
      issuetype: 'Task',
      sprint: 'HCC Sprint 48',
      url: 'https://redhat.atlassian.net/browse/CPUX-6535'
    },
    {
      key: 'CPUX-6540',
      summary: 'Research role-based access control patterns',
      status: 'To Do',
      priority: 'High',
      assignee: 'Kendra Marchant',
      updated: '2025-05-05',
      created: '2025-05-01',
      issuetype: 'Story',
      sprint: 'HCC Sprint 49',
      url: 'https://redhat.atlassian.net/browse/CPUX-6540'
    },
    {
      key: 'CPUX-6542',
      summary: 'Prototype alert configuration wizard',
      status: 'To Do',
      priority: 'Medium',
      assignee: 'Kendra Marchant',
      updated: '2025-05-12',
      created: '2025-05-05',
      issuetype: 'Story',
      sprint: 'HCC Sprint 49',
      url: 'https://redhat.atlassian.net/browse/CPUX-6542'
    },
    {
      key: 'CPUX-6550',
      summary: 'Design integration hub landing page',
      status: 'To Do',
      priority: 'High',
      assignee: 'Kendra Marchant',
      updated: '2025-05-30',
      created: '2025-05-19',
      issuetype: 'Story',
      sprint: 'HCC Sprint 50',
      url: 'https://redhat.atlassian.net/browse/CPUX-6550'
    },
    {
      key: 'CPUX-6553',
      summary: 'Update event log table interactions',
      status: 'To Do',
      priority: 'Low',
      assignee: 'Kendra Marchant',
      updated: '2025-06-06',
      created: '2025-06-02',
      issuetype: 'Task',
      sprint: 'HCC Sprint 50',
      url: 'https://redhat.atlassian.net/browse/CPUX-6553'
    },
    {
      key: 'CPUX-6560',
      summary: 'Design cross-service navigation improvements',
      status: 'To Do',
      priority: 'High',
      assignee: 'Kendra Marchant',
      updated: '2025-06-20',
      created: '2025-06-16',
      issuetype: 'Story',
      sprint: 'HCC Sprint 51',
      url: 'https://redhat.atlassian.net/browse/CPUX-6560'
    },
    {
      key: 'CPUX-6563',
      summary: 'Finalize Q3 UX roadmap priorities',
      status: 'To Do',
      priority: 'Medium',
      assignee: 'Kendra Marchant',
      updated: '2025-06-25',
      created: '2025-06-23',
      issuetype: 'Task',
      sprint: 'HCC Sprint 51',
      url: 'https://redhat.atlassian.net/browse/CPUX-6563'
    }
  ];

  React.useEffect(() => {
    setIsLoading(true);
    setTimeout(() => {
      setIssues(mockIssues);
      setIsLoading(false);
    }, 500);
  }, []);

  // Get all unique sprints from the data
  const allSprints = React.useMemo(() => {
    const sprintSet = new Set(issues.map(issue => issue.sprint));
    return Array.from(sprintSet).sort();
  }, [issues]);

  // Determine which sprints are visible based on the quarter filter
  const visibleSprints = React.useMemo(() => {
    if (quarterFilter === 'all') {
      // Show only the current (most recent) sprint
      return allSprints.slice(-1);
    }

    const selectedQuarter = quarterOptions.find(q => q.value === quarterFilter);
    if (!selectedQuarter) return allSprints.slice(-1);

    return allSprints.filter(sprint => {
      const sprintIssues = issues.filter(issue => issue.sprint === sprint);
      return sprintIssues.some(issue => issueHasDateInQuarter(issue, selectedQuarter));
    });
  }, [quarterFilter, allSprints, issues, quarterOptions]);

  // Reset active tab if current tab's sprint is no longer visible
  React.useEffect(() => {
    if (visibleSprints.length > 0 && typeof activeSprintTab === 'number' && activeSprintTab >= visibleSprints.length) {
      setActiveSprintTab(0);
    }
  }, [visibleSprints, activeSprintTab]);

  // Get issues for the currently active sprint tab, applying search and status/priority filters
  const currentSprintIssues = React.useMemo(() => {
    const currentSprint = visibleSprints[activeSprintTab as number];
    if (!currentSprint) return [];

    let filtered = issues.filter(issue => issue.sprint === currentSprint);

    if (searchValue) {
      filtered = filtered.filter(issue =>
        issue.key.toLowerCase().includes(searchValue.toLowerCase()) ||
        issue.summary.toLowerCase().includes(searchValue.toLowerCase())
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(issue => issue.status === statusFilter);
    }

    if (priorityFilter !== 'all') {
      filtered = filtered.filter(issue => issue.priority === priorityFilter);
    }

    return filtered;
  }, [issues, visibleSprints, activeSprintTab, searchValue, statusFilter, priorityFilter]);

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'done': return 'green';
      case 'in progress': return 'blue';
      case 'to do': return 'grey';
      case 'blocked': return 'red';
      default: return 'grey';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case 'high': return 'red';
      case 'medium': return 'orange';
      case 'low': return 'green';
      default: return 'grey';
    }
  };

  const handleRefresh = () => {
    setIsLoading(true);
    setError(null);
    setTimeout(() => {
      setIssues(mockIssues);
      setIsLoading(false);
    }, 500);
  };

  const handleSprintTabSelect = (_event: React.MouseEvent<HTMLElement> | React.KeyboardEvent | MouseEvent, tabIndex: string | number) => {
    setActiveSprintTab(tabIndex);
  };

  const uniqueStatuses = Array.from(new Set(issues.map(issue => issue.status)));
  const uniquePriorities = Array.from(new Set(issues.map(issue => issue.priority)));

  // Get the selected quarter label for the dropdown toggle
  const selectedQuarterLabel = quarterFilter === 'all'
    ? 'Current sprint'
    : quarterOptions.find(q => q.value === quarterFilter)?.label || 'Current sprint';

  return (
    <>
      <PageSection hasBodyWrapper={false}>
        <Breadcrumb>
          <BreadcrumbItem>Overview</BreadcrumbItem>
          <BreadcrumbItem isActive>HCC Sprints</BreadcrumbItem>
        </Breadcrumb>
      </PageSection>

      <PageSection hasBodyWrapper={false}>
        <Flex alignItems={{ default: 'alignItemsCenter' }} spaceItems={{ default: 'spaceItemsSm' }}>
          <FlexItem>
            <div className="pf-m-align-self-center" style={{ minWidth: '40px' }}>
              <div style={{
                width: '32px',
                height: '32px',
                backgroundColor: '#0052CC',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontWeight: 'bold',
                fontSize: '14px'
              }}>
                J
              </div>
            </div>
          </FlexItem>
          <FlexItem alignSelf={{ default: 'alignSelfStretch' }}>
            <div style={{ borderLeft: '1px solid #d2d2d2', height: '100%', marginRight: '16px' }}></div>
          </FlexItem>
          <FlexItem flex={{ default: 'flex_1' }}>
            <Flex alignItems={{ default: 'alignItemsCenter' }} spaceItems={{ default: 'spaceItemsMd' }}>
              <FlexItem>
                <Title headingLevel="h1" size="2xl">HCC Sprints</Title>
              </FlexItem>
              <FlexItem>
                <Dropdown
                  isOpen={isQuarterDropdownOpen}
                  onOpenChange={(isOpen: boolean) => setIsQuarterDropdownOpen(isOpen)}
                  onSelect={(_, value) => {
                    setQuarterFilter(value as string);
                    setIsQuarterDropdownOpen(false);
                    setActiveSprintTab(0);
                  }}
                  toggle={(toggleRef: React.Ref<any>) => (
                    <MenuToggle
                      ref={toggleRef}
                      aria-label="Quarter filter"
                      onClick={() => setIsQuarterDropdownOpen(!isQuarterDropdownOpen)}
                    >
                      {selectedQuarterLabel}
                      <ChevronDownIcon style={{ marginLeft: '8px' }} />
                    </MenuToggle>
                  )}
                  shouldFocusToggleOnSelect
                >
                  <DropdownList>
                    <DropdownItem value="all">Current sprint</DropdownItem>
                    {quarterOptions.map(q => (
                      <DropdownItem key={q.value} value={q.value}>{q.label}</DropdownItem>
                    ))}
                  </DropdownList>
                </Dropdown>
              </FlexItem>
            </Flex>
            <Content>
              <p style={{ margin: '8px 0 0', color: '#6a6e73' }}>View stories and tasks organized by sprint. Use the quarter filter to narrow visible sprints.</p>
              <div style={{ marginTop: '12px' }}>
                <Button
                  variant="link"
                  isInline
                  icon={<ExternalLinkAltIcon />}
                  iconPosition="end"
                  component="a"
                  href="https://redhat.atlassian.net"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open JIRA
                </Button>
              </div>
            </Content>
          </FlexItem>
          <FlexItem>
            <Button
              variant="secondary"
              icon={<SyncIcon />}
              onClick={handleRefresh}
              isDisabled={isLoading}
            >
              Refresh
            </Button>
          </FlexItem>
        </Flex>
      </PageSection>

      <PageSection hasBodyWrapper={false} style={{ paddingTop: 0 }}>
        {isLoading ? (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <Spinner size="lg" />
            <div style={{ marginTop: '16px', color: '#6a6e73' }}>Loading sprint data...</div>
          </div>
        ) : error ? (
          <EmptyState variant={EmptyStateVariant.full}>
            <EmptyStateBody>
              <Content>{error}</Content>
            </EmptyStateBody>
          </EmptyState>
        ) : visibleSprints.length === 0 ? (
          <EmptyState variant={EmptyStateVariant.full}>
            <EmptyStateBody>
              <Content>No sprints found for the selected quarter. Try choosing a different quarter.</Content>
            </EmptyStateBody>
          </EmptyState>
        ) : (
          <>
            {/* Sprint tabs */}
            <Tabs activeKey={activeSprintTab} onSelect={handleSprintTabSelect} style={{ marginBottom: '24px' }}>
              {visibleSprints.map((sprint, index) => {
                const sprintIssueCount = issues.filter(i => i.sprint === sprint).length;
                return (
                  <Tab
                    key={sprint}
                    eventKey={index}
                    title={
                      <TabTitleText>
                        {sprint} <Badge isRead style={{ marginLeft: '6px' }}>{sprintIssueCount}</Badge>
                      </TabTitleText>
                    }
                  />
                );
              })}
            </Tabs>

            {/* Filters */}
            <Card>
              <CardHeader>
                <Flex justifyContent={{ default: 'justifyContentSpaceBetween' }} alignItems={{ default: 'alignItemsCenter' }}>
                  <FlexItem>
                    <Title headingLevel="h2" size="lg">
                      {visibleSprints[activeSprintTab as number] || 'Sprint'}
                    </Title>
                  </FlexItem>
                  <FlexItem>
                    <Badge isRead>
                      {currentSprintIssues.length} {currentSprintIssues.length === 1 ? 'issue' : 'issues'}
                    </Badge>
                  </FlexItem>
                </Flex>
              </CardHeader>
              <Divider />
              <CardBody>
                <Flex spaceItems={{ default: 'spaceItemsMd' }} style={{ marginBottom: '24px' }}>
                  <FlexItem flex={{ default: 'flex_1' }}>
                    <SearchInput
                      placeholder="Search by key or summary..."
                      value={searchValue}
                      onChange={(_, value) => setSearchValue(value)}
                      onClear={() => setSearchValue('')}
                    />
                  </FlexItem>
                  <FlexItem>
                    <Dropdown
                      isOpen={isStatusDropdownOpen}
                      onOpenChange={(isOpen: boolean) => setIsStatusDropdownOpen(isOpen)}
                      onSelect={(_, value) => {
                        setStatusFilter(value as string);
                        setIsStatusDropdownOpen(false);
                      }}
                      toggle={(toggleRef: React.Ref<any>) => (
                        <MenuToggle
                          ref={toggleRef}
                          aria-label="Status filter"
                          onClick={() => setIsStatusDropdownOpen(!isStatusDropdownOpen)}
                        >
                          <FilterIcon style={{ marginRight: '8px' }} />
                          {statusFilter === 'all' ? 'All statuses' : statusFilter}
                          <ChevronDownIcon style={{ marginLeft: '8px' }} />
                        </MenuToggle>
                      )}
                      shouldFocusToggleOnSelect
                    >
                      <DropdownList>
                        <DropdownItem value="all">All statuses</DropdownItem>
                        {uniqueStatuses.map(status => (
                          <DropdownItem key={status} value={status}>{status}</DropdownItem>
                        ))}
                      </DropdownList>
                    </Dropdown>
                  </FlexItem>
                  <FlexItem>
                    <Dropdown
                      isOpen={isPriorityDropdownOpen}
                      onOpenChange={(isOpen: boolean) => setIsPriorityDropdownOpen(isOpen)}
                      onSelect={(_, value) => {
                        setPriorityFilter(value as string);
                        setIsPriorityDropdownOpen(false);
                      }}
                      toggle={(toggleRef: React.Ref<any>) => (
                        <MenuToggle
                          ref={toggleRef}
                          aria-label="Priority filter"
                          onClick={() => setIsPriorityDropdownOpen(!isPriorityDropdownOpen)}
                        >
                          <FilterIcon style={{ marginRight: '8px' }} />
                          {priorityFilter === 'all' ? 'All priorities' : priorityFilter}
                          <ChevronDownIcon style={{ marginLeft: '8px' }} />
                        </MenuToggle>
                      )}
                      shouldFocusToggleOnSelect
                    >
                      <DropdownList>
                        <DropdownItem value="all">All priorities</DropdownItem>
                        {uniquePriorities.map(priority => (
                          <DropdownItem key={priority} value={priority}>{priority}</DropdownItem>
                        ))}
                      </DropdownList>
                    </Dropdown>
                  </FlexItem>
                </Flex>

                {/* Table */}
                {currentSprintIssues.length === 0 ? (
                  <EmptyState variant={EmptyStateVariant.full}>
                    <EmptyStateBody>
                      <Content>No issues found matching your filters in this sprint.</Content>
                    </EmptyStateBody>
                  </EmptyState>
                ) : (
                  <Table variant="compact" aria-label="Sprint issues table">
                    <Thead>
                      <Tr>
                        <Th>Key</Th>
                        <Th>Summary</Th>
                        <Th>Type</Th>
                        <Th>Status</Th>
                        <Th>Priority</Th>
                        <Th>Created</Th>
                        <Th>Updated</Th>
                      </Tr>
                    </Thead>
                    <Tbody>
                      {currentSprintIssues.map((issue) => (
                        <Tr key={issue.key}>
                          <Td>
                            <Button
                              variant="link"
                              isInline
                              component="a"
                              href={issue.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              icon={<ExternalLinkAltIcon />}
                              iconPosition="end"
                            >
                              {issue.key}
                            </Button>
                          </Td>
                          <Td>{issue.summary}</Td>
                          <Td>
                            <Badge isRead>{issue.issuetype}</Badge>
                          </Td>
                          <Td>
                            <Label color={getStatusColor(issue.status)}>{issue.status}</Label>
                          </Td>
                          <Td>
                            <Label color={getPriorityColor(issue.priority)}>{issue.priority}</Label>
                          </Td>
                          <Td>{issue.created}</Td>
                          <Td>{issue.updated}</Td>
                        </Tr>
                      ))}
                    </Tbody>
                  </Table>
                )}
              </CardBody>
            </Card>
          </>
        )}
      </PageSection>
    </>
  );
};

export { JIRA };
