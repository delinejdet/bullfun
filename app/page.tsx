export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-4">Solbull.fun</h1>
        <p className="text-xl text-gray-600">Solana Bull Token Platform</p>
      </header>
      
      <main className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold mb-4">Token Trading</h2>
            <p className="text-gray-600 mb-4">
              Trade Solana tokens with ease using our platform.
            </p>
            <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
              Start Trading
            </button>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold mb-4">Create Token</h2>
            <p className="text-gray-600 mb-4">
              Launch your own token on the Solana blockchain.
            </p>
            <button className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">
              Create Token
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}