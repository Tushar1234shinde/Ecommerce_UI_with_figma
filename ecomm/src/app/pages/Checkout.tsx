import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Smartphone, Building2, Banknote, Check } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const { cart, user, isAuthenticated, clearCart } = useAppContext();
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = subtotal > 50 ? 0 : 5.99;
  const total = subtotal + deliveryFee;

  const handlePlaceOrder = async () => {
    if (!isAuthenticated) {
      navigate('/login?redirect=/checkout');
      return;
    }

    setIsProcessing(true);
    // Simulate order processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    clearCart();
    setIsProcessing(false);
    navigate('/order-success');
  };

  if (cart.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Address Section */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl mb-4">Delivery Address</h2>
              {isAuthenticated && user?.addresses && user.addresses.length > 0 ? (
                <div className="space-y-4">
                  {user.addresses.map(address => (
                    <div
                      key={address.id}
                      className={`border-2 rounded-lg p-4 cursor-pointer transition-colors ${
                        address.isDefault ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-medium">{address.name}</p>
                          <p className="text-gray-600 text-sm mt-1">{address.addressLine1}</p>
                          {address.addressLine2 && (
                            <p className="text-gray-600 text-sm">{address.addressLine2}</p>
                          )}
                          <p className="text-gray-600 text-sm">
                            {address.city}, {address.state} - {address.pincode}
                          </p>
                          <p className="text-gray-600 text-sm mt-1">Phone: {address.phone}</p>
                        </div>
                        {address.isDefault && (
                          <span className="text-xs bg-blue-600 text-white px-2 py-1 rounded">Default</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <button className="w-full py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-gray-400 hover:text-gray-700 transition-colors">
                  + Add New Address
                </button>
              )}
            </div>

            {/* Payment Section */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl mb-4">Payment Method</h2>
              <div className="space-y-3">
                <div
                  onClick={() => setPaymentMethod('card')}
                  className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                    paymentMethod === 'card' ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <CreditCard className="w-6 h-6 mr-3 text-gray-600" />
                  <span>Credit / Debit Card</span>
                  {paymentMethod === 'card' && <Check className="w-5 h-5 ml-auto text-blue-600" />}
                </div>

                <div
                  onClick={() => setPaymentMethod('upi')}
                  className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                    paymentMethod === 'upi' ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <Smartphone className="w-6 h-6 mr-3 text-gray-600" />
                  <span>UPI</span>
                  {paymentMethod === 'upi' && <Check className="w-5 h-5 ml-auto text-blue-600" />}
                </div>

                <div
                  onClick={() => setPaymentMethod('netbanking')}
                  className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                    paymentMethod === 'netbanking'
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <Building2 className="w-6 h-6 mr-3 text-gray-600" />
                  <span>Net Banking</span>
                  {paymentMethod === 'netbanking' && <Check className="w-5 h-5 ml-auto text-blue-600" />}
                </div>

                <div
                  onClick={() => setPaymentMethod('cod')}
                  className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                    paymentMethod === 'cod' ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <Banknote className="w-6 h-6 mr-3 text-gray-600" />
                  <span>Cash on Delivery</span>
                  {paymentMethod === 'cod' && <Check className="w-5 h-5 ml-auto text-blue-600" />}
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-24">
              <h2 className="text-xl mb-4">Order Summary</h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal ({cart.length} items)</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery Fee</span>
                  <span>{deliveryFee === 0 ? 'FREE' : `$${deliveryFee.toFixed(2)}`}</span>
                </div>
                <div className="border-t pt-3">
                  <div className="flex justify-between text-xl">
                    <span>Total Amount</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={handlePlaceOrder}
                disabled={isProcessing}
                className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white py-3 px-6 rounded-md transition-colors"
              >
                {isProcessing ? 'Processing...' : 'Place Order'}
              </button>

              {!isAuthenticated && (
                <p className="text-sm text-red-600 mt-4 text-center">
                  Please login to place an order
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
