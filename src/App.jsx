const STATS = [
  { label: 'Orders today', value: '128', change: '+12%' },
  { label: 'Revenue', value: '$4,320', change: '+8%' },
  { label: 'Active products', value: '56', change: '+2' },
  { label: 'Visitors', value: '2,940', change: '-3%' },
]

const RECENT_ORDERS = [
  { id: '#1042', customer: 'Customer A', total: '$120.00', status: 'Paid' },
  { id: '#1041', customer: 'Customer B', total: '$75.50', status: 'Shipped' },
  { id: '#1040', customer: 'Customer C', total: '$210.00', status: 'Pending' },
  { id: '#1039', customer: 'Customer D', total: '$42.90', status: 'Paid' },
]

function StatCard({ label, value, change }) {
  const isNegative = change.startsWith('-')
  return (
    <div className="card stat">
      <span className="stat-label">{label}</span>
      <span className="stat-value">{value}</span>
      <span className={isNegative ? 'stat-change down' : 'stat-change up'}>{change}</span>
    </div>
  )
}

function RecentOrders() {
  return (
    <div className="card">
      <h2>Recent orders</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Order</th>
              <th>Customer</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {RECENT_ORDERS.map((order) => (
              <tr key={order.id}>
                <td>{order.id}</td>
                <td>{order.customer}</td>
                <td>{order.total}</td>
                <td>
                  <span className={`badge ${order.status.toLowerCase()}`}>{order.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <div className="page">
      <header className="header">
        <h1>Store Dashboard</h1>
        <span className="muted">Overview of today&apos;s activity</span>
      </header>

      <main>
        <section className="stats">
          {STATS.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </section>
        <RecentOrders />
      </main>

      <footer className="footer muted">
        <span>Contact: support@example.com</span>
        <span>© {new Date().getFullYear()} Store Dashboard</span>
      </footer>
    </div>
  )
}
