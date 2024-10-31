import React from 'react'
import PageLayout from '@/components/layouts/page-layout'
import {Tabs, TabsContent, TabsList, TabsTrigger} from '@/components/ui/tabs';

import { productData, productTabs } from '@/constants';
import ProductCard from '@/components/atoms/ProductCard';


export default function Page() {
  return (
    <PageLayout
        header={{
        title: "Our Products",  
        sub_title: "Experience innovation with our advanced digital solutions"
      }}
    >
        <div className='py-10 lg:py-20 lg:px-12'>
            <section className="container">
                <div className="flex justify-center">
                    <Tabs defaultValue="All" className="w-full">
                        <TabsList className="tab">
                            {productTabs.map((tab) => (
                                <TabsTrigger key={tab.label} value={tab.value} className="tabsTrigger">
                                    <p>{tab.label}</p>
                                </TabsTrigger>
                            ))}
                        </TabsList>
                        
                        {productTabs.map((tab) => (
                            <TabsContent 
                                key={`content-${tab.label}`} 
                                value={tab.value}
                            >
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-7 mt-6 lg:mt-20 pt-8">
                                {productData.map((product,) => (
                                    <ProductCard
                                        key={product.id}
                                        title={product.title}
                                        description={product.description}
                                        avatar={product.avatar}
                                        productCover={product.productCover}
                                    />
                                ))}
                            </div>   
                            </TabsContent>
                        ))}
                    </Tabs>
                </div>
            </section>
        </div>
    </PageLayout>
  )
}