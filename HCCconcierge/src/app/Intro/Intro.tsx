import * as React from 'react';
import { Link } from 'react-router-dom';
import {
  PageSection,
  Title,
  List,
  ListItem,
  Card,
  CardBody,
  CardTitle,
  CardHeader,
} from '@patternfly/react-core';

const EXPERIENCE_2_PROMPT = 'Show me RHEL systems and OpenShift clusters that I have access to.';

const Intro: React.FunctionComponent = () => {

  return (
    <PageSection>
      <div>
        <Title headingLevel="h1" size="2xl">
          Prototype intro
        </Title>
        <p style={{ marginTop: '1rem', maxWidth: '70ch' }}>
          This prototype contains links to four different user experiences. Click the element with the{' '}
          <span style={{
            display: 'inline-block',
            width: 0, height: 0,
            borderTop: '7px solid transparent',
            borderBottom: '7px solid transparent',
            borderLeft: '12px solid hotpink',
            verticalAlign: 'middle',
            margin: '0 4px',
          }} />{' '}
          next to it on each page.
        </p>
      </div>

      <List isPlain style={{ marginTop: '1.5rem', maxWidth: '60ch' }}>
        <ListItem>
          <Card style={{ marginBottom: '1rem' }}>
            <CardHeader>
              <CardTitle>
                <Link to="/dashboard">Experience 1</Link>
              </CardTitle>
            </CardHeader>
            <CardBody>
              <p>
                User wants to see RHEL systems with critical vulnerabilities and clicks the suggested prompt button.
              </p>
              <p style={{ marginTop: '0.75rem', marginBottom: 0 }}>
                <em>Demonstrates:</em> navigating the user to an existing table, filtered by the attributes RHEL systems + CVEs critical.
              </p>
            </CardBody>
          </Card>
        </ListItem>
        <ListItem>
          <Card style={{ marginBottom: '1rem' }}>
            <CardHeader>
              <CardTitle>
                <Link to="/dashboard?exp=2">Experience 2</Link>
              </CardTitle>
            </CardHeader>
            <CardBody>
              <p style={{ marginBottom: 0 }}>
                User types &quot;{EXPERIENCE_2_PROMPT}&quot;
              </p>
              <p style={{ marginTop: '0.75rem', marginBottom: 0 }}>
                <em>Demonstrates:</em> HCC generating a page on the fly (that does not exist as a standard page) including two different types of systems for which the user has roles (permissions).
              </p>
            </CardBody>
          </Card>
        </ListItem>
        <ListItem>
          <Card style={{ marginBottom: '1rem' }}>
            <CardHeader>
              <CardTitle>
                <Link to="/dashboard?exp=3">Experience 3</Link>
              </CardTitle>
            </CardHeader>
            <CardBody>
              <p>
                User clicks the suggested prompt button &quot;What else do I need to set up on HCC?&quot;
              </p>
              <p style={{ marginTop: '0.75rem', marginBottom: 0 }}>
                <em>Demonstrates:</em> HCC generating a list of uncompleted set up tasks in the right panel that then offers in context navigation links to complete them.
              </p>
            </CardBody>
          </Card>
        </ListItem>
        <ListItem>
          <Card style={{ marginBottom: '1rem' }}>
            <CardHeader>
              <CardTitle>
                <Link to="/clusters">Experience 4</Link>
              </CardTitle>
            </CardHeader>
            <CardBody>
              <p>
                User invokes the Virtual Assistant from the Change Workspace modal on the Clusters page.
              </p>
              <p style={{ marginTop: '0.75rem', marginBottom: 0 }}>
                <em>Demonstrates:</em> the Virtual Assistant surfacing workspace access impact (users losing and gaining access) inline alongside the Change Workspace dialog.
              </p>
            </CardBody>
          </Card>
        </ListItem>
      </List>
    </PageSection>
  );
};

export { Intro };
