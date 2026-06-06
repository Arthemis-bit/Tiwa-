/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Cause {
  id: string;
  title: string;
  beneficiary: string;
  description: string;
  detailedDescription: string;
  imageUrl: string;
  collected: number;
  target: number;
  contributors: number;
  views: number;
  shares: number;
  category: string;
  date: string;
  urgent: boolean;
}

export interface Category {
  id: string;
  name: string;
  iconName: string; // references lucide icon
}

export interface Testimonial {
  id: string;
  name: string;
  role: 'bénéficiaire' | 'donateur';
  text: string;
  imageUrl: string;
  location: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface DonationSubmission {
  firstName: string;
  lastName: string;
  amount: number;
  paymentMethod: 'skill' | 'wise' | 'card' | 'transfer';
}
