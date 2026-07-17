import * as React from 'react';
import {
  Breadcrumb,
  BreadcrumbItem,
  Button,
  Content,
  Flex,
  FlexItem,
  Label,
  PageSection,
  Pagination,
  SearchInput,
  Tabs,
  Tab,
  TabTitleText,
  Title,
  Toolbar,
  ToolbarContent,
  ToolbarItem,
  ToolbarGroup
} from '@patternfly/react-core';
import {
  Table,
  Thead,
  Tr,
  Th,
  Tbody,
  Td
} from '@patternfly/react-table';
import { 
  ExternalLinkAltIcon,
  ChevronRightIcon,
  ChevronDownIcon,
  EllipsisVIcon,
  FilterIcon,
  StarIcon
} from '@patternfly/react-icons';
import { Link } from 'react-router-dom';

const Integrations: React.FunctionComponent = () => {
  const [activeTab, setActiveTab] = React.useState<string | number>('cloud');
  const [searchValue, setSearchValue] = React.useState('');
  const [expandedSection, setExpandedSection] = React.useState(false);

  const integrations = [
    { name: 'mio_aws', type: 'Amazon Web Services', connectedApps: ['Cost Management', 'RHEL management'], dateAdded: '4 months ago', status: 'Unavailable' },
    { name: 'test-6feb', type: 'Amazon Web Services', connectedApps: ['RHEL management'], dateAdded: '5 months ago', status: 'Unavailable' },
    { name: 'cost-mgmt-kflux-rhel-p01', type: 'Amazon Web Services', connectedApps: ['Cost Management'], dateAdded: '7 months ago', status: 'Available' },
    { name: 'cost-mgmt-kflux-osp-p01', type: 'Amazon Web Services', connectedApps: ['Cost Management'], dateAdded: '7 months ago', status: 'Available' },
    { name: 'cost-mgmt-kflux-mpc', type: 'Amazon Web Services', connectedApps: ['Cost Management'], dateAdded: '8 months ago', status: 'Available' },
    { name: 'cost-mgmt-kflux-prd-rh03', type: 'Amazon Web Services', connectedApps: ['Cost Management'], dateAdded: '1 year ago', status: 'Available' },
    { name: 'cost-mgmt-kflux-ocp-p01', type: 'Amazon Web Services', connectedApps: ['Cost Management'], dateAdded: '1 year ago', status: 'Available' },
    { name: 'cost-mgmt-stone-prod-p02', type: 'Amazon Web Services', connectedApps: ['Cost Management'], dateAdded: '1 year ago', status: 'Available' },
    { name: 'cost-mgmt-kflux-prd-rh02', type: 'Amazon Web Services', connectedApps: ['Cost Management'], dateAdded: '1 year ago', status: 'Available' },
    { name: 'cost-mgmt-stone-prc-rh01', type: 'Amazon Web Services', connectedApps: ['Cost Management'], dateAdded: '1 year ago', status: 'Available' },
    { name: 'cost-mgmt-stone-stage-p01', type: 'Amazon Web Services', connectedApps: ['Cost Management'], dateAdded: '1 year ago', status: 'Available' },
    { name: 'cost-mgmt-stone-stg-rh01', type: 'Amazon Web Services', connectedApps: ['Cost Management'], dateAdded: '1 year ago', status: 'Available' },
    { name: 'cost-mgmt-stone-stg-rh02', type: 'Amazon Web Services', connectedApps: ['Cost Management'], dateAdded: '1 year ago', status: 'Available' },
    { name: 'cost-mgmt-stone-stg-rh03', type: 'Amazon Web Services', connectedApps: ['Cost Management'], dateAdded: '1 year ago', status: 'Available' },
  ];

  const getStatusColor = (status: string): 'green' | 'orange' | 'red' | 'grey' => {
    switch (status) {
      case 'Available': return 'green';
      case 'Partially available': return 'orange';
      case 'Unavailable': return 'red';
      default: return 'grey';
    }
  };

  const getAppColor = (app: string): 'green' | 'purple' | 'blue' => {
    switch (app) {
      case 'Cost Management': return 'green';
      case 'RHEL management': return 'purple';
      default: return 'blue';
    }
  };

  const filteredIntegrations = integrations.filter(integration =>
    integration.name.toLowerCase().includes(searchValue.toLowerCase()) ||
    integration.type.toLowerCase().includes(searchValue.toLowerCase())
  );

  return (
    <React.Fragment>
      {/* Breadcrumb */}
      <PageSection variant="default" padding={{ default: 'padding' }} style={{ paddingBottom: 0 }}>
        <Breadcrumb>
          <BreadcrumbItem to="#">Settings</BreadcrumbItem>
          <BreadcrumbItem isActive>Integrations</BreadcrumbItem>
        </Breadcrumb>
      </PageSection>

      <PageSection variant="default" padding={{ default: 'padding' }} style={{ paddingTop: '8px', paddingBottom: 0 }}>
        <p style={{ color: 'hotpink', fontWeight: 'bold', fontSize: '16px', margin: '0 0 4px' }}>END</p>
        <p style={{ color: '#ff69b4', fontWeight: 'bold', margin: '0 0 8px', maxWidth: '90ch' }}>
          Comment: this page exists in HCC today. When the user clicked the navigation link in the steps in the panel, it navigated her to the existing integrations page.
        </p>
        <p style={{ margin: '0.5rem 0 0' }}>
          <span aria-hidden="true">&lt;---</span>{' '}
          <Link to="/intro" style={{ color: '#0066cc' }}>
            Back to prototype intro page
          </Link>
        </p>
      </PageSection>

      {/* Header */}
      <PageSection variant="default" padding={{ default: 'padding' }}>
        <Flex
          direction={{ default: 'column', md: 'row' }}
          justifyContent={{ default: 'justifyContentSpaceBetween' }}
          alignItems={{ md: 'alignItemsCenter' }}
          spaceItems={{ default: 'spaceItemsMd' }}
        >
          <FlexItem>
            <Title headingLevel="h1" size="2xl">Integrations</Title>
          </FlexItem>
          <FlexItem>
            <Flex spaceItems={{ default: 'spaceItemsSm' }}>
              <FlexItem>
                <Button variant="primary">Create Integration</Button>
              </FlexItem>
              <FlexItem>
                <Button variant="plain" aria-label="Favorite">
                  <StarIcon />
                </Button>
              </FlexItem>
              <FlexItem>
                <Button variant="plain" aria-label="More actions">
                  <EllipsisVIcon />
                </Button>
              </FlexItem>
            </Flex>
          </FlexItem>
        </Flex>

        <Content component="p" style={{ marginTop: '16px', maxWidth: '800px' }}>
          Integrating third-party applications expands the scope of notifications beyond emails and messages, so that you can view and manage Hybrid Cloud Console events from your preferred platform dashboard. Cloud integrations connect your cloud provider accounts with the Hybrid Cloud Console to collect data, so you can use console services with your cloud providers.
        </Content>

        <div style={{ marginTop: '8px' }}>
          <Button variant="link" isInline icon={<ExternalLinkAltIcon />} iconPosition="end">
            Learn more
          </Button>
        </div>
      </PageSection>

      {/* Tabs + Content */}
      <PageSection variant="default" padding={{ default: 'padding' }} style={{ paddingTop: 0 }}>
        <Tabs activeKey={activeTab} onSelect={(_, tabIndex) => setActiveTab(tabIndex)}>
          <Tab eventKey="overview" title={<TabTitleText>Overview</TabTitleText>} />
          <Tab eventKey="cloud" title={<TabTitleText>Cloud</TabTitleText>} />
          <Tab eventKey="redhat" title={<TabTitleText>Red Hat</TabTitleText>} />
        </Tabs>

        {/* Expandable hint */}
        <div style={{ marginTop: '16px', marginBottom: '16px' }}>
          <Button
            variant="link"
            isInline
            onClick={() => setExpandedSection(!expandedSection)}
            icon={expandedSection ? <ChevronDownIcon /> : <ChevronRightIcon />}
            iconPosition="start"
          >
            I connected to cloud. Now what?
          </Button>
        </div>

        {/* Toolbar */}
        <Toolbar>
          <ToolbarContent>
            <ToolbarGroup>
              <ToolbarItem>
                <Button variant="control">
                  <FilterIcon /> Name
                </Button>
              </ToolbarItem>
              <ToolbarItem>
                <SearchInput
                  placeholder="Filter by Name"
                  value={searchValue}
                  onChange={(_, value) => setSearchValue(value)}
                  onClear={() => setSearchValue('')}
                  style={{ maxWidth: '240px' }}
                />
              </ToolbarItem>
              <ToolbarItem>
                <Button variant="secondary">Add integration</Button>
              </ToolbarItem>
            </ToolbarGroup>
            <ToolbarItem variant="pagination" align={{ default: 'alignEnd' }}>
              <Pagination
                itemCount={filteredIntegrations.length}
                perPage={filteredIntegrations.length}
                page={1}
                isCompact
              />
            </ToolbarItem>
          </ToolbarContent>
        </Toolbar>

        {/* Table */}
        <Table aria-label="Integrations table" variant="compact">
          <Thead>
            <Tr>
              <Th width={20}>Name</Th>
              <Th width={20}>Type</Th>
              <Th width={25}>Connected applications</Th>
              <Th width={15}>Date added</Th>
              <Th width={15}>Status</Th>
              <Th width={10} />
            </Tr>
          </Thead>
          <Tbody>
            {filteredIntegrations.map((integration, index) => (
              <Tr key={index}>
                <Td dataLabel="Name">
                  <Button variant="link" isInline style={{ padding: 0 }}>
                    {integration.name}
                  </Button>
                </Td>
                <Td dataLabel="Type">{integration.type}</Td>
                <Td dataLabel="Connected applications">
                  <Flex spaceItems={{ default: 'spaceItemsXs' }} flexWrap={{ default: 'wrap' }}>
                    {integration.connectedApps.map((app, appIndex) => (
                      <FlexItem key={appIndex}>
                        <Label color={getAppColor(app)} isCompact>{app}</Label>
                      </FlexItem>
                    ))}
                  </Flex>
                </Td>
                <Td dataLabel="Date added">{integration.dateAdded}</Td>
                <Td dataLabel="Status">
                  <Label color={getStatusColor(integration.status)} isCompact>
                    {integration.status}
                  </Label>
                </Td>
                <Td dataLabel="" isActionCell>
                  <Button variant="plain" aria-label="Actions">
                    <EllipsisVIcon />
                  </Button>
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </PageSection>
    </React.Fragment>
  );
};

export { Integrations };
