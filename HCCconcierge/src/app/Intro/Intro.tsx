import * as React from 'react';
import { Link } from 'react-router-dom';
import {
  Button,
  PageSection,
  Title,
  List,
  ListItem,
  Card,
  CardBody,
  CardTitle,
  CardHeader,
} from '@patternfly/react-core';
import { CopyIcon } from '@patternfly/react-icons';

const EXPERIENCE_2_PROMPT = 'Show me RHEL systems and OpenShift clusters that I have access to.';

const Intro: React.FunctionComponent = () => {
  const [copied, setCopied] = React.useState(false);

  const copyExperience2Prompt = async () => {
    try {
      await navigator.clipboard.writeText(EXPERIENCE_2_PROMPT);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy prompt text', error);
    }
  };

  return (
    <PageSection>
      <div>
        <Title headingLevel="h1" size="2xl">
          Prototype intro
        </Title>
        <p style={{ marginTop: '1rem', maxWidth: '60ch' }}>
          This prototype contains links to three different user experiences:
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
                <Link to="/dashboard">Experience 2</Link>
              </CardTitle>
            </CardHeader>
            <CardBody>
              <p style={{ marginBottom: 0 }}>
                User types &quot;{EXPERIENCE_2_PROMPT}&quot;{' '}
                <Button
                  variant="plain"
                  aria-label={copied ? 'Prompt copied' : 'Copy prompt to clipboard'}
                  onClick={copyExperience2Prompt}
                  style={{ padding: '2px', verticalAlign: 'middle' }}
                >
                  <CopyIcon />
                </Button>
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
                <Link to="/dashboard">Experience 3</Link>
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
      </List>
    </PageSection>
  );
};

export { Intro };
