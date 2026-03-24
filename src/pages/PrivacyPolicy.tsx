import PageLayout from '../components/PageLayout';

const PrivacyPolicy = () => {
  return (
    <PageLayout title="Privacy Policy">
      <div className="prose max-w-4xl text-gray-600 font-medium">
        <p className="mb-8">Your privacy is important to us. It is GreenLeaf Landscaping's policy to respect your privacy regarding any information we may collect from you across our website.</p>
        <h2 className="text-3xl font-black text-gray-900 mb-6">Information We Collect</h2>
        <p className="mb-8">We only ask for personal information when we truly need it to provide a service to you. We collect it by fair and lawful means, with your knowledge and consent.</p>
        <h2 className="text-3xl font-black text-gray-900 mb-6">Data Retention</h2>
        <p className="mb-8">We only retain collected information for as long as necessary to provide you with your requested service.</p>
      </div>
    </PageLayout>
  );
};

export default PrivacyPolicy;
