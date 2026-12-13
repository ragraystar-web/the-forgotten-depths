
import { useEffect } from 'react';
import { Link } from 'react-router-dom';

function OrderHistory({
  orders,
  ordersLoading,
  ordersError,
  selectedOrder,
  setSelectedOrder,
  fetchOrders
}) {
  useEffect(() => {
    setSelectedOrder(null);
    fetchOrders();
  }, []);

  return (
    <section className="order-history">
      <div className="order-history-header">
        <div className="order-history-title">
          <h2>THE ORDER ARCHIVES</h2>
          <p>A record of every transaction preserved in the archives.</p>
        </div>

        <Link to="/">⌂ Home</Link>
      </div>

      {ordersLoading && <p>Loading order history...</p>}

      {ordersError && (
        <p className="error-message">{ordersError}</p>
      )}

      {!ordersLoading && !ordersError && orders.length === 0 && (
        <p>No orders have been recorded yet.</p>
      )}

      {!ordersLoading && !ordersError && orders.length > 0 && (
        <div className="order-list">
          {orders.map((order) => (
            <div className="order-card" key={order.orderId}>
              <h3>{order.orderId}</h3>

              <p>
                Date: {new Date(order.date).toLocaleString('en-PH')}
              </p>

              <p>
                Total: ₱{order.total.toLocaleString('en-PH', {
                  minimumFractionDigits: 2
                })}
              </p>

              <button onClick={() => setSelectedOrder(order)}>
                View Details
              </button>
            </div>
          ))}
        </div>
      )}

      {selectedOrder && (
        <div className="order-details">
          <h3>Order Details</h3>

          <p>Order ID: {selectedOrder.orderId}</p>

          <h4>Purchased Books</h4>

          {selectedOrder.items.map((item) => (
            <div className="order-detail-item" key={item.id}>
              <p><strong>{item.title}</strong></p>
              <p>Quantity: {item.quantity}</p>
              <p>
                Unit Price: ₱{item.unitPrice.toLocaleString('en-PH', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
                })}
              </p>
              <p>
                Subtotal: ₱{item.subtotal.toLocaleString('en-PH', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
                })}
              </p>
            </div>
          ))}

          <h3>
            Total: ₱{selectedOrder.total.toLocaleString('en-PH', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
            })}
          </h3>

          <button onClick={() => setSelectedOrder(null)}>
            Close Details
          </button>
        </div>
      )}
    </section>
  );
}

export default OrderHistory;
