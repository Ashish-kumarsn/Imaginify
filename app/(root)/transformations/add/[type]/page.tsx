// app/(root)/transformations/add/[type]/page.tsx

import Header from '@/components/shared/Header';
import TransformationForm from '@/components/shared/TransformationForm';
import { transformationTypes } from '@/constants';
import { getUserById } from '@/lib/actions/user.actions';
import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { TransformationTypeKey, SearchParamProps } from '@/types';

const AddTransformationTypePage = async (
  { params }: { params: SearchParamProps['params'] }
) => {
  const type = params.type as TransformationTypeKey;

  const { userId } = await auth();
  if (!userId) redirect('/sign-in');

  const transformation = transformationTypes[type];
  if (!transformation) {
    redirect('/'); // or show 404 if unknown type
  }

  const user = await getUserById(userId);

  return (
    <>
      <Header
        title={transformation.title}
        subtitle={transformation.subTitle}
      />

      <section className="mt-10">
        <TransformationForm
          action="Add"
          userId={user._id}
          type={transformation.type as TransformationTypeKey}
          creditBalance={user.creditBalance}
        />
      </section>
    </>
  );
};

export default AddTransformationTypePage;
