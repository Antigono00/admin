import { useEffect, useState } from 'react';
import {
  DataRequestBuilder,
  RadixDappToolkit,
  RadixNetwork,
  WalletApi
} from '@radixdlt/radix-dapp-toolkit';
import { Loader2, CheckCircle, XCircle } from 'lucide-react';

interface CashoutItem {
  id: number;
  user_id: number;
  tcorvax_amount: number;
  cvx_address: string;
  status: string;
  tx_hash?: string;
}

function App() {
  const [walletApi, setWalletApi] = useState<WalletApi | null>(null);
  const [pendingCashouts, setPendingCashouts] = useState<CashoutItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [processing, setProcessing] = useState<number | null>(null);
  const [connected, setConnected] = useState(false);
  const [accounts, setAccounts] = useState<string[]>([]);

  const loadPendingCashouts = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch('/api/pending_cashouts', {
        headers: {
          'Accept': 'application/json',
          'Cache-Control': 'no-cache'
        }
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (!Array.isArray(data)) {
        throw new Error('Invalid data format received from API');
      }
      
      setPendingCashouts(data);
    } catch (e) {
      console.error('Error loading pending cashouts:', e);
      setError('Failed to load pending cashouts. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const initializeDappToolkit = () => {
      const dAppDefinitionAddress = 'account_rdx12yszc3rh4yq3h9syvg5uv4ennzg8ujkmtaptc4r3a9npe6wgzwn7ar';
      
      const rdtInstance = RadixDappToolkit({
        dAppDefinitionAddress,
        networkId: RadixNetwork.Mainnet,
        applicationName: 'Corvax Admin',
        applicationVersion: '1.0.0',
      });

      rdtInstance.walletApi.setRequestData(
        DataRequestBuilder.accounts().exactly(1)
      );

      const subscription = rdtInstance.walletApi.walletData$.subscribe({
        next: (data) => {
          const isConnected = !!data.accounts?.length;
          setConnected(isConnected);
          setWalletApi(rdtInstance.walletApi);
          setAccounts(isConnected ? data.accounts.map(a => a.address) : []);
        },
        error: (err) => console.error('Wallet data error:', err)
      });

      loadPendingCashouts();
      const refreshInterval = setInterval(loadPendingCashouts, 30000);

      return () => {
        subscription.unsubscribe();
        clearInterval(refreshInterval);
        rdtInstance.destroy();
      };
    };

    initializeDappToolkit();
  }, []);

  const updateCashoutStatus = async (pendingId: number, status: 'approved' | 'rejected', txHash?: string) => {
    try {
      const updateResponse = await fetch(`/api/update_cashout_status/${pendingId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status, tx_hash: txHash }),
      });

      if (!updateResponse.ok) {
        throw new Error(`Failed to update cashout status (${updateResponse.status})`);
      }

      setPendingCashouts(prev => 
        prev.map(item => 
          item.id === pendingId ? { ...item, status, tx_hash: txHash } : item
        )
      );

      return true;
    } catch (error) {
      console.error('Error updating cashout status:', error);
      throw error;
    }
  };

  const approveCashout = async (pendingId: number, tCorvaxAmt: number, userCvxAddress: string) => {
    if (!walletApi || !connected || !accounts.length) {
      alert('Wallet not connected!');
      return;
    }

    try {
      setProcessing(pendingId);
      const ratio = 50;
      const toSend = tCorvaxAmt / ratio;
      const CVX_RESOURCE = 'resource_rdx1th04p2c55884yytgj0e8nq79ze9wjnvu4rpg9d7nh3t698cxdt0cr9';
      const adminAccount = accounts[0];

      const manifest = `
CALL_METHOD
  Address("${adminAccount}")
  "withdraw"
  Address("${CVX_RESOURCE}")
  Decimal("${toSend}");
      
TAKE_FROM_WORKTOP
  Address("${CVX_RESOURCE}")
  Decimal("${toSend}")
  Bucket("cvx_tokens");
      
CALL_METHOD
  Address("${userCvxAddress}")
  "try_deposit_or_abort"
  Bucket("cvx_tokens")
  None;
      `.trim().replace(/\n\s+/g, '\n');

      const result = await walletApi.sendTransaction({
        transactionManifest: manifest,
        version: 1,
        message: `Processing cashout #${pendingId}`,
      });

      if (result.isErr()) {
        throw new Error(result.error.message);
      }

      const txHash = result.value.transactionIntentHash;
      await updateCashoutStatus(pendingId, 'approved', txHash);
      await loadPendingCashouts();
      alert(`Successfully processed cashout #${pendingId}`);
    } catch (err) {
      console.error('Transaction error:', err);
      alert(err instanceof Error ? err.message : 'Transaction failed');
    } finally {
      setProcessing(null);
    }
  };

  const rejectCashout = async (pendingId: number) => {
    if (!connected) {
      alert('Please connect your wallet first!');
      return;
    }

    try {
      setProcessing(pendingId);
      
      if (confirm('Are you sure you want to reject this cashout request?')) {
        await updateCashoutStatus(pendingId, 'rejected');
        await loadPendingCashouts();
        alert(`Cashout #${pendingId} rejected`);
      }
    } catch (err) {
      console.error('Error rejecting cashout:', err);
      alert(err instanceof Error ? err.message : 'Rejection failed');
    } finally {
      setProcessing(null);
    }
  };

  return (
    <div className="bg-gradient-to-b from-gray-900 to-gray-800 text-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Corvax Admin Panel
            </h1>
            <p className="text-gray-400 mt-2">Manage pending cashout requests</p>
          </div>
          
          <div className="flex items-center gap-4 w-full sm:w-auto">
            <div className={`px-4 py-2 rounded-full ${connected ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
              {connected ? 'Wallet Connected' : 'Wallet Disconnected'}
            </div>
            <radix-connect-button />
          </div>
        </div>

        {error && (
          <div className="bg-red-900/50 border border-red-500 text-red-200 p-4 rounded-lg mb-6">
            <p className="font-medium">Error</p>
            <p className="text-sm opacity-90">{error}</p>
          </div>
        )}

        <div className="bg-gray-800/50 rounded-xl shadow-xl overflow-hidden border border-gray-700">
          {loading ? (
            <div className="flex items-center justify-center p-12">
              <Loader2 className="w-8 h-8 animate-spin text-blue-400" />
            </div>
          ) : (
            <div className="overflow-x-auto relative">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-900/50">
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300 whitespace-nowrap">ID</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300 whitespace-nowrap">User</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300 whitespace-nowrap">TCorvax</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300 whitespace-nowrap">CVX</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300 whitespace-nowrap">Address</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300 whitespace-nowrap">Status</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300 whitespace-nowrap sticky right-0 bg-gray-900/50">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {pendingCashouts.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-900/30 transition-colors">
                      <td className="px-6 py-4 text-sm whitespace-nowrap">{item.id}</td>
                      <td className="px-6 py-4 text-sm whitespace-nowrap">{item.user_id}</td>
                      <td className="px-6 py-4 text-sm whitespace-nowrap">{item.tcorvax_amount}</td>
                      <td className="px-6 py-4 text-sm whitespace-nowrap">{(item.tcorvax_amount / 50).toFixed(2)}</td>
                      <td className="px-6 py-4 text-sm font-mono text-gray-400 max-w-[200px] truncate">
                        {item.cvx_address}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          item.status === 'pending'
                            ? 'bg-yellow-400/20 text-yellow-300'
                            : item.status === 'approved'
                            ? 'bg-green-500/20 text-green-300'
                            : 'bg-red-500/20 text-red-300'
                        }`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap sticky right-0 bg-gray-900/50">
                        {item.status === 'pending' && (
                          <div className="flex gap-2">
                            <button
                              onClick={() => approveCashout(item.id, item.tcorvax_amount, item.cvx_address)}
                              disabled={processing === item.id || !connected}
                              className={`
                                px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2
                                ${processing === item.id
                                  ? 'bg-blue-500/50 cursor-wait'
                                  : connected
                                    ? 'bg-green-500 hover:bg-green-600 active:bg-green-700'
                                    : 'bg-gray-700 cursor-not-allowed opacity-50'
                                }
                                transition-colors
                              `}
                            >
                              {processing === item.id ? (
                                <span className="flex items-center gap-2">
                                  <Loader2 className="w-4 h-4 animate-spin" />
                                  Processing...
                                </span>
                              ) : (
                                <>
                                  <CheckCircle className="w-4 h-4" />
                                  Approve
                                </>
                              )}
                            </button>
                            <button
                              onClick={() => rejectCashout(item.id)}
                              disabled={processing === item.id || !connected}
                              className={`
                                px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2
                                ${processing === item.id
                                  ? 'bg-red-500/50 cursor-wait'
                                  : connected
                                    ? 'bg-red-500 hover:bg-red-600 active:bg-red-700'
                                    : 'bg-gray-700 cursor-not-allowed opacity-50'
                                }
                                transition-colors
                              `}
                            >
                              {processing === item.id ? (
                                <span className="flex items-center gap-2">
                                  <Loader2 className="w-4 h-4 animate-spin" />
                                  Processing...
                                </span>
                              ) : (
                                <>
                                  <XCircle className="w-4 h-4" />
                                  Reject
                                </>
                              )}
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
