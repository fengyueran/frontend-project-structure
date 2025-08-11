import React from 'react'

import styles from './orders-page.module.css'

import { OrderManagement } from '@/features/order-management'

export const OrdersPage: React.FC = () => {
  return (
    <div className={styles.ordersPage}>
      <div className={styles.ordersContainer}>
        <div className={styles.ordersHeader}>
          <h1>我的订单</h1>
          <p className={styles.ordersSubtitle}>管理您的所有订单信息</p>
        </div>
        <div className={styles.ordersContent}>
          <OrderManagement />
        </div>
      </div>
    </div>
  )
}
