import React from 'react';
import { Card, CardHeader } from '@fluentui/react-components';
import faqs from './faqs.json';

const FAQList = () => {
  return (
    <div className="FAQList">
        <container className="container flex flex-row">
        {faqs.map((faq, index) => (
            <Card key={index}>
            <CardHeader header={<h3>{faq.question}</h3>} />
            <p>{faq.answer}</p>
            </Card>
        ))}
        </container>
    </div>
  );
};

export default FAQList;