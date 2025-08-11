import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import styles from './home.module.css'

import { Button } from '@/shared/ui'
import { cn } from '@/shared/lib'

export function HomePage() {
  const navigate = useNavigate()
  const { t } = useTranslation()

  const handleProductsClick = () => {
    navigate('/products')
  }

  return (
    <div className={styles.homePage}>
      {/* 主要内容 */}
      <main className={styles.homeMain}>
        {/* 英雄区域 */}
        <section className={styles.heroSection}>
          <div className={styles.container}>
            <h2>{t('home.hero.title')}</h2>
            <p>{t('home.hero.description')}</p>
            <Button className={cn(styles.btn, styles.btnPrimary)} onClick={handleProductsClick}>
              {t('home.hero.startShopping')}
            </Button>
          </div>
        </section>

        {/* 商品分类区域 */}
        <section className={styles.categoriesSection}>
          <div className={styles.container}>
            <h2>{t('home.categories.title')}</h2>
            <div className={styles.categoriesGrid}>
              <div className={styles.categoryCard}>
                <h3>{t('home.categories.subtitle')}</h3>
                <div>
                  <div>
                    <span>📱</span>
                    <span>{t('home.categories.electronics')}</span>
                    <p>{t('home.categories.electronics.desc')}</p>
                  </div>
                  <div>
                    <span>👕</span>
                    <span>{t('home.categories.clothing')}</span>
                    <p>{t('home.categories.clothing.desc')}</p>
                  </div>
                  <div>
                    <span>🏠</span>
                    <span>{t('home.categories.home')}</span>
                    <p>{t('home.categories.home.desc')}</p>
                  </div>
                  <div>
                    <span>📚</span>
                    <span>{t('home.categories.books')}</span>
                    <p>{t('home.categories.books.desc')}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 特色商品区域 */}
        <section className={styles.featuredSection}>
          <div className={styles.container}>
            <h2>{t('home.featured.title')}</h2>
            <p>{t('home.featured.description')}</p>
            <div className={styles.featuredGrid}>
              <div className={styles.featuredCard}>
                <h3>{t('home.featured.hotSales')}</h3>
                <p>{t('home.featured.hotSales.desc')}</p>
              </div>
              <div className={styles.featuredCard}>
                <h3>{t('home.featured.flashSale')}</h3>
                <p>{t('home.featured.flashSale.desc')}</p>
              </div>
              <div className={styles.featuredCard}>
                <h3>{t('home.featured.newProducts')}</h3>
                <p>{t('home.featured.newProducts.desc')}</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 购物车侧边栏已在 App 根组件中统一渲染 */}
    </div>
  )
}
