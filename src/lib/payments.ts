import Razorpay from 'razorpay';
import crypto from 'crypto';

// Initialize Razorpay instance
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || '',
  key_secret: process.env.RAZORPAY_KEY_SECRET || '',
});

/**
 * Create a Razorpay order
 */
export async function createOrder(params: {
  amount: number; // in INR
  currency?: string;
  orderId: string;
  customerName: string;
  customerEmail: string;
  customerContact: string;
}) {
  try {
    const options = {
      amount: Math.round(params.amount * 100), // Convert to paise
      currency: params.currency || 'INR',
      receipt: params.orderId,
      notes: {
        customer_name: params.customerName,
        customer_email: params.customerEmail,
        customer_contact: params.customerContact,
      },
    };

    const order = await razorpay.orders.create(options);

    return {
      success: true,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
    };
  } catch (error) {
    console.error('Razorpay order creation error:', error);
    return {
      success: false,
      error: 'Failed to create payment order',
    };
  }
}

/**
 * Verify Razorpay payment signature
 */
export function verifyPaymentSignature(params: {
  orderId: string;
  paymentId: string;
  signature: string;
}): boolean {
  try {
    const text = `${params.orderId}|${params.paymentId}`;
    const secret = process.env.RAZORPAY_KEY_SECRET || '';

    const generatedSignature = crypto
      .createHmac('sha256', secret)
      .update(text)
      .digest('hex');

    return generatedSignature === params.signature;
  } catch (error) {
    console.error('Signature verification error:', error);
    return false;
  }
}

/**
 * Process refund
 */
export async function processRefund(params: {
  paymentId: string;
  amount?: number; // Optional for partial refund
  reason?: string;
}) {
  try {
    const refund = await razorpay.payments.refund(params.paymentId, {
      amount: params.amount ? Math.round(params.amount * 100) : undefined,
      notes: {
        reason: params.reason || 'Customer requested refund',
      },
    });

    return {
      success: true,
      refundId: refund.id,
      amount: (refund.amount ?? 0) / 100,
      status: refund.status,
    };
  } catch (error) {
    console.error('Refund processing error:', error);
    return {
      success: false,
      error: 'Failed to process refund',
    };
  }
}

/**
 * Calculate platform commission
 */
export function calculateCommission(params: {
  saleAmount: number;
  commissionRate: number; // Percentage
}): {
  saleAmount: number;
  commission: number;
  creatorEarnings: number;
  platformEarnings: number;
} {
  const commission = params.saleAmount * (params.commissionRate / 100);
  const creatorEarnings = params.saleAmount - commission;

  return {
    saleAmount: params.saleAmount,
    commission: params.commissionRate,
    creatorEarnings: Math.round(creatorEarnings * 100) / 100,
    platformEarnings: Math.round(commission * 100) / 100,
  };
}

/**
 * Format currency for display
 */
export function formatCurrency(amount: number, currency: string = 'INR'): string {
  if (currency === 'INR') {
    return `₹${amount.toLocaleString('en-IN')}`;
  }
  return `${currency} ${amount.toLocaleString()}`;
}

/**
 * Generate order number
 */
export function generateOrderNumber(): string {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 8);
  return `EQ-${timestamp}-${random}`.toUpperCase();
}
