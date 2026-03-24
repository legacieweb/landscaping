import PageLayout from '../components/PageLayout';

const TermsOfService = () => {
  return (
    <PageLayout title="Terms of Service">
      <div className="prose max-w-4xl text-gray-600 font-medium">
        <p className="mb-8">By accessing the website at GreenLeaf Landscaping, you are agreeing to be bound by these terms of service.</p>
        <h2 className="text-3xl font-black text-gray-900 mb-6">Use License</h2>
        <p className="mb-8">Permission is granted to temporarily download one copy of the materials (information or software) on GreenLeaf Landscaping's website for personal, non-commercial transitory viewing only.</p>
        <h2 className="text-3xl font-black text-gray-900 mb-6">Disclaimer</h2>
        <p className="mb-8">The materials on GreenLeaf Landscaping's website are provided on an 'as is' basis.</p>
      </div>
    </PageLayout>
  );
};

export default TermsOfService;
