import { useState } from 'react';
import styled from 'styled-components';
import { Home, Plus, LogIn, Users, Copy, Check, ArrowRight } from 'lucide-react';
import { SERVER_URL } from '../config';

const PageContainer = styled.div`
  min-height: calc(100vh - 200px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
`;

const Title = styled.h1`
  font-size: 28px;
  color: #333;
  margin-bottom: 10px;
  text-align: center;
`;

const Subtitle = styled.p`
  color: #666;
  margin-bottom: 40px;
  text-align: center;
`;

const Card = styled.div`
  background: white;
  border-radius: 20px;
  padding: 32px;
  width: 100%;
  max-width: 400px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
`;

const TabContainer = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 24px;
`;

const Tab = styled.button<{ active: boolean }>`
  flex: 1;
  padding: 12px;
  border: none;
  border-radius: 12px;
  background: ${props => props.active ? 'linear-gradient(135deg, #ff6b9d, #c44569)' : '#f5f5f5'};
  color: ${props => props.active ? 'white' : '#666'};
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
`;

const Input = styled.input`
  width: 100%;
  padding: 14px 16px;
  border: 2px solid #eee;
  border-radius: 12px;
  font-size: 16px;
  margin-bottom: 16px;
  text-align: center;
  text-transform: uppercase;
  letter-spacing: 2px;

  &:focus {
    outline: none;
    border-color: #ff6b9d;
  }

  &::placeholder {
    color: #bbb;
  }
`;

const Button = styled.button`
  width: 100%;
  padding: 14px;
  background: linear-gradient(135deg, #ff6b9d, #c44569);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.3s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 15px rgba(255, 107, 157, 0.4);
  }

  &:disabled {
    background: #ccc;
    cursor: not-allowed;
    transform: none;
  }
`;

const RoomCode = styled.div`
  background: #f8f8f8;
  padding: 20px;
  border-radius: 12px;
  text-align: center;
  margin-bottom: 20px;
`;

const Code = styled.div`
  font-size: 32px;
  font-weight: 700;
  color: #ff6b9d;
  letter-spacing: 4px;
  margin-bottom: 10px;
`;

const CopyButton = styled.button`
  background: white;
  border: 1px solid #ddd;
  padding: 8px 16px;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 0 auto;
  font-size: 14px;
  color: #666;

  &:hover {
    border-color: #ff6b9d;
    color: #ff6b9d;
  }
`;

const ErrorMessage = styled.div`
  color: #f44336;
  font-size: 14px;
  margin-bottom: 16px;
  text-align: center;
`;

const SuccessMessage = styled.div`
  color: #4caf50;
  font-size: 14px;
  margin-bottom: 16px;
  text-align: center;
`;

interface RoomPageProps {
  onJoinRoom: (roomId: string) => void;
}

export function RoomPage({ onJoinRoom }: RoomPageProps) {
  const [activeTab, setActiveTab] = useState<'create' | 'join'>('create');
  const [roomCode, setRoomCode] = useState('');
  const [inputCode, setInputCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [copied, setCopied] = useState(false);

  const createRoom = async () => {
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch(`${SERVER_URL}/api/room/create`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });

      const data = await response.json();

      if (data.success) {
        setRoomCode(data.roomId);
        setSuccess('房间创建成功！');
        onJoinRoom(data.roomId);
      } else {
        setError('创建房间失败');
      }
    } catch (err) {
      setError('网络错误，请检查服务器连接');
    } finally {
      setLoading(false);
    }
  };

  const joinRoom = async () => {
    if (!inputCode.trim()) {
      setError('请输入房间号');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch(`${SERVER_URL}/api/room/join`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roomId: inputCode.toUpperCase() })
      });

      const data = await response.json();

      if (data.success) {
        setSuccess('加入房间成功！');
        onJoinRoom(inputCode.toUpperCase());
      } else {
        setError('房间不存在');
      }
    } catch (err) {
      setError('网络错误，请检查服务器连接');
    } finally {
      setLoading(false);
    }
  };

  const copyCode = () => {
    navigator.clipboard.writeText(roomCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <PageContainer>
      <Title>🏠 创建或加入房间</Title>
      <Subtitle>和另一半一起开始甜蜜点餐吧</Subtitle>

      <Card>
        <TabContainer>
          <Tab
            active={activeTab === 'create'}
            onClick={() => setActiveTab('create')}
          >
            <Plus size={18} />
            创建房间
          </Tab>
          <Tab
            active={activeTab === 'join'}
            onClick={() => setActiveTab('join')}
          >
            <LogIn size={18} />
            加入房间
          </Tab>
        </TabContainer>

        {error && <ErrorMessage>{error}</ErrorMessage>}
        {success && <SuccessMessage>{success}</SuccessMessage>}

        {activeTab === 'create' ? (
          <>
            {roomCode ? (
              <>
                <RoomCode>
                  <Code>{roomCode}</Code>
                  <div style={{ color: '#666', fontSize: '14px', marginBottom: '10px' }}>
                    把房间号发给另一半
                  </div>
                  <CopyButton onClick={copyCode}>
                    {copied ? <Check size={16} /> : <Copy size={16} />}
                    {copied ? '已复制' : '复制房间号'}
                  </CopyButton>
                </RoomCode>
                <Button onClick={() => onJoinRoom(roomCode)}>
                  进入房间
                  <ArrowRight size={18} />
                </Button>
              </>
            ) : (
              <Button onClick={createRoom} disabled={loading}>
                {loading ? '创建中...' : (
                  <>
                    <Home size={18} />
                    创建新房间
                  </>
                )}
              </Button>
            )}
          </>
        ) : (
          <>
            <Input
              placeholder="输入6位房间号"
              value={inputCode}
              onChange={(e) => setInputCode(e.target.value.toUpperCase())}
              maxLength={6}
            />
            <Button onClick={joinRoom} disabled={loading}>
              {loading ? '加入中...' : (
                <>
                  <Users size={18} />
                  加入房间
                </>
              )}
            </Button>
          </>
        )}
      </Card>
    </PageContainer>
  );
}
