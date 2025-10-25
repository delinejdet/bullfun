interface CoinPageProps {
  params: {
    mint: string
  }
}

export default function CoinPage({ params }: CoinPageProps) {
  const { mint } = params

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-4">Token Details</h1>
        <p className="text-lg text-gray-600">Mint Address: {mint}</p>
      </header>
      
      <main className="max-w-4xl mx-auto">
        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold mb-4">Token Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Mint Address</label>
              <p className="mt-1 text-sm text-gray-900 break-all">{mint}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Network</label>
              <p className="mt-1 text-sm text-gray-900">Solana Mainnet</p>
            </div>
          </div>
          
          <div className="mt-6">
            <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mr-4">
              Trade Token
            </button>
            <button className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded">
              View on Explorer
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}