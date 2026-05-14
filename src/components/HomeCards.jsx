import React from 'react'

export const HomeCards = () => {
  return (
    <>
        <section className='py-4'>
            <div className='container-x1 lg:container m:auto'>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-4 p-4
                rounded-lg'>
                    <div className='bg-gray-100 p-6 rounded-lg shadow-md'>
                        <h2 className='text-2xl font-bold'>For Developers</h2>
                        <p className='mt-2 mb-4'>
                            Browse our best jobs and start your career now!
                        </p>
                        <a 
                          href="/jobs.html"
                          className='inline-Block bg-black
                          text-white rounded-lg px-4 py-2
                          hover:bg-gray-700'>
                            Browse Job
                        </a>
                    </div>
                    <div className='bg-indigo-100 p-6 rounded-lg shadow-md'>
                        <h2 className='text-2xl font-bold'>For Employers</h2>
                        <p className='mt-2 mb-4'>
                            List your job to find the perfect developer 
                            for the role
                        </p>
                        <a 
                          href="/jobs.html"
                          className='inline-Block bg-indigo-500
                          text-white rounded-lg px-4 py-2
                          hover:bg-indigo-600'>
                            Add Jobs
                        </a>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}
