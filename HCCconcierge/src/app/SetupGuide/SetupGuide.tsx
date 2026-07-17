import * as React from 'react';
import {
  Button,
  Card,
  CardBody,
  Content,
  DrawerActions,
  DrawerCloseButton,
  DrawerContentBody,
  DrawerHead,
  DrawerPanelContent,
  Flex,
  FlexItem,
  TextInput,
  Title
} from '@patternfly/react-core';
import { useNavigate } from 'react-router-dom';
import { 
  CheckIcon, 
  PaperPlaneIcon
} from '@patternfly/react-icons';

interface SetupGuideProps {
  isOpen: boolean;
  onClose: () => void;
  showCloudHelpByDefault?: boolean;
  highlightSendButton?: boolean;
}

const SetupGuide: React.FunctionComponent<SetupGuideProps> = ({ isOpen, onClose, showCloudHelpByDefault = false, highlightSendButton = false }) => {
  const [searchValue, setSearchValue] = React.useState('');
  const [showCloudHelp, setShowCloudHelp] = React.useState(showCloudHelpByDefault);
  const [isTyping, setIsTyping] = React.useState(false);
  const [hasTyped, setHasTyped] = React.useState(false);
  const [sendButtonActive, setSendButtonActive] = React.useState(false);
  const [hasClickedIntegrations, setHasClickedIntegrations] = React.useState(false);
  const navigate = useNavigate();

  // Reset state when panel closes
  React.useEffect(() => {
    if (!isOpen) {
      setHasTyped(false);
      setIsTyping(false);
      setSendButtonActive(false);
      setSearchValue('');
      setShowCloudHelp(false);
      setHasClickedIntegrations(false);
    }
  }, [isOpen]);

  // Typewriter effect: type "Connect to public clouds" after panel opens,
  // then highlight the send button, then auto-show the cloud help content
  React.useEffect(() => {
    if (!isOpen || hasTyped) return;

    const phrase = 'Connect to public clouds';
    let charIndex = 0;
    let cancelled = false;

    const startDelay = setTimeout(() => {
      if (cancelled) return;
      setIsTyping(true);

      const typeInterval = setInterval(() => {
        if (cancelled) { clearInterval(typeInterval); return; }
        charIndex++;
        setSearchValue(phrase.slice(0, charIndex));
        if (charIndex >= phrase.length) {
          clearInterval(typeInterval);
          setIsTyping(false);
          setHasTyped(true);
          setSendButtonActive(true);

          setTimeout(() => {
            if (!cancelled) {
              setShowCloudHelp(true);
              setSendButtonActive(false);
              setSearchValue('');
            }
          }, 600);
        }
      }, 70);
    }, 800);

    return () => {
      cancelled = true;
      clearTimeout(startDelay);
    };
  }, [isOpen, hasTyped]);

  const setupSteps = [
    {
      id: 'setup-notifications',
      title: 'Set up notifications',
      completed: true,
      description: ''
    },
    {
      id: 'connect-public-clouds',
      title: 'Connect to public clouds',
      completed: false,
      description: ''
    },
    {
      id: 'verify-access-control',
      title: 'Verify access control',
      completed: false,
      description: ''
    },
    {
      id: 'customize-dashboard',
      title: 'Customize your dashboard',
      completed: false,
      description: ''
    },
    {
      id: 'other-setup-step',
      title: 'Other setup step',
      completed: false,
      description: ''
    },
    {
      id: 'configure-third-party-idp',
      title: 'Configure Third Party IdP',
      completed: true,
      description: ''
    }
  ];

  const completedSteps = setupSteps.filter(step => step.completed).length;
  const totalSteps = setupSteps.length;

  const handleInputChange = (value: string) => {
    if (isTyping) {
      setIsTyping(false);
      setHasTyped(true);
    }
    setSearchValue(value);
  };

  const handlePaperPlaneClick = () => {
    const lowerValue = searchValue.toLowerCase();
    if (lowerValue.includes('connect to public clouds') || 
        lowerValue.includes('connect to clouds') || 
        lowerValue.includes('public clouds') || 
        lowerValue.includes('connect')) {
      setShowCloudHelp(true);
    } else {
      setShowCloudHelp(false);
    }
    setSearchValue('');
    setSendButtonActive(false);
  };

  return (
    <DrawerPanelContent defaultSize="400px">
      <DrawerHead>
        <Title headingLevel="h2" size="xl" style={{ fontWeight: 'bold', color: '#151515' }}>
          {completedSteps} of {totalSteps} HCC setup tasks complete
        </Title>
        <DrawerActions>
          <DrawerCloseButton onClick={onClose} />
        </DrawerActions>
      </DrawerHead>
      <DrawerContentBody style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        {/* Setup Steps Card */}
        <Card style={{
          border: '1px solid #d2d2d2',
          borderRadius: '8px',
          backgroundColor: 'white'
        }}>
          <CardBody style={{ padding: '16px' }}>
            <Flex direction={{ default: 'column' }} spaceItems={{ default: 'spaceItemsMd' }}>
              {setupSteps.map((step) => (
                <FlexItem key={step.id}>
                  <Flex alignItems={{ default: 'alignItemsCenter' }} spaceItems={{ default: 'spaceItemsMd' }}>
                    <FlexItem>
                      {step.completed ? (
                        <div style={{
                          width: '20px',
                          height: '20px',
                          borderRadius: '50%',
                          backgroundColor: '#0066cc',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0
                        }}>
                          <CheckIcon style={{ color: 'white', fontSize: '12px' }} />
                        </div>
                      ) : (
                        <div style={{
                          width: '20px',
                          height: '20px',
                          borderRadius: '50%',
                          border: '2px dashed #d2d2d2',
                          backgroundColor: 'transparent',
                          flexShrink: 0
                        }} />
                      )}
                    </FlexItem>
                    <FlexItem flex={{ default: 'flex_1' }}>
                      <Content style={{ 
                        color: '#151515',
                        fontSize: '14px'
                      }}>
                        {step.title}
                      </Content>
                    </FlexItem>
                  </Flex>
                </FlexItem>
              ))}
            </Flex>
          </CardBody>
        </Card>

        {/* Help Text */}
        {showCloudHelp && (
          <Card style={{ marginTop: '16px', border: '1px solid #d2d2d2', borderRadius: '8px' }}>
            <CardBody>
              <Flex direction={{ default: 'column' }} spaceItems={{ default: 'spaceItemsSm' }}>
                <FlexItem>
                  <Title headingLevel="h4" size="md" style={{ color: '#000', marginBottom: '8px' }}>
                    Connect to public clouds
                  </Title>
                </FlexItem>
                <FlexItem>
                  <Content style={{ fontSize: '14px', color: '#000' }}>
                    1. Navigate to the{' '}
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                      {!hasClickedIntegrations && (
                        <span style={{
                          display: 'inline-block',
                          width: 0, height: 0,
                          borderTop: '6px solid transparent',
                          borderBottom: '6px solid transparent',
                          borderLeft: '10px solid hotpink',
                          flexShrink: 0,
                          verticalAlign: 'middle',
                        }} />
                      )}
                      <Button 
                        variant="link" 
                        isInline 
                        style={{ padding: 0, fontSize: '14px', color: '#0066cc' }}
                        onClick={() => setHasClickedIntegrations(true)}
                      >
                        Integrations page
                      </Button>
                    </span>{' '}
                    and click Add integrations.
                  </Content>
                </FlexItem>
              </Flex>
            </CardBody>
          </Card>
        )}

        {showCloudHelp && hasClickedIntegrations && (
          <div style={{ marginTop: '16px' }}>
            <p style={{ color: 'hotpink', fontWeight: 'bold', fontSize: '16px', margin: '0 0 6px' }}>END</p>
            <p style={{ color: '#ff69b4', fontWeight: 'bold', fontSize: '13px', margin: '0 0 10px', maxWidth: '90ch' }}>
              Comment: this page exists in HCC today. When the user clicked the navigation link in the steps in the panel, it navigated her to the existing integrations page.
            </p>
            <p style={{ margin: 0, fontSize: '14px' }}>
              <span aria-hidden="true">&larr;</span>{' '}
              <Button
                variant="link"
                isInline
                style={{ padding: 0, fontSize: '14px', color: '#0066cc' }}
                onClick={() => { onClose(); navigate('/intro'); }}
              >
                Back to prototype intro page
              </Button>
            </p>
          </div>
        )}

        {/* AI Assistant Section — pinned to bottom */}
        <div style={{ marginTop: 'auto', paddingTop: '24px', borderTop: '1px solid #eee' }}>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '6px' }}>
            {highlightSendButton && (
              <span style={{
                position: 'absolute',
                right: '52px',
                top: '50%',
                transform: 'translateY(-50%)',
                display: 'inline-block',
                width: 0, height: 0,
                borderTop: '7px solid transparent',
                borderBottom: '7px solid transparent',
                borderLeft: '12px solid hotpink',
                flexShrink: 0,
                zIndex: 1,
              }} />
            )}
            <TextInput
              type="text"
              placeholder=""
              value={searchValue}
              onChange={(_, value) => handleInputChange(value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  handlePaperPlaneClick();
                }
              }}
              style={{ 
                paddingRight: '50px',
                height: '48px',
                fontSize: '16px'
              }}
            />
            <button
              style={{
                position: 'absolute',
                right: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: sendButtonActive ? '#0066cc' : 'transparent',
                border: 'none',
                cursor: 'pointer',
                padding: '8px',
                borderRadius: sendButtonActive ? '50%' : '4px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'background 0.3s ease, border-radius 0.3s ease'
              }}
              onClick={handlePaperPlaneClick}
            >
              <PaperPlaneIcon style={{ color: sendButtonActive ? '#fff' : '#0066cc', fontSize: '20px', transition: 'color 0.3s ease' }} />
            </button>
          </div>
        </div>
      </DrawerContentBody>
    </DrawerPanelContent>
  );
};

export { SetupGuide };
