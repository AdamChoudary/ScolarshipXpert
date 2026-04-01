'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Navbar from '@/app/components/Navbar2';
import myimage from '/public/assets/2.jpeg';
import yimage1 from '/public/profile2.jpg';

interface UniversityDetails {
  educational_information: {
    university_name: string;
    country: string;
    state: string;
    city_name: string;
    university_rank: string;
  };
  program_information: {
    program_name: string;
    program_duration: string;
    subject_rank: string;
    faculty_department_name: string;
    university_fee_home_currency: string;
  };
  application_requirements: {
    age_limit: string;
    documents_required: {
      passport: string;
      academic_transcripts: string;
      cv: string;
      motivation_letter: string;
      recommendation_letters: string;
    };
    application_link: string;
    support_email: string;
    support_phone_number: string;
    percentage_chances_of_admission: string;
  };
  educational_assessment_scores: {
    english_proficiency_requirement: {
      ielts: string;
      tofel: string;
      pte: string;
    };
    gre_score_required: string;
    gmat_score_required: string;
    sat: string;
    gat: string;
    master_cgpa: string;
    bachelors_cgpa: string;
    a_levels: string;
    international_baccalaureate: string;
    o_levels: string;
  };
  embassy_requirements_for_visa_issuance: {
    english_proficiency_requirement: {
      ielts: string;
      tofel: string;
      pte: string;
    };
    blocked_account_requirement: {
      amount: string;
      currency: string;
    };
    proof_of_funds_requirement: string;
    visa_laws_link: string;
  };
  earning_opportunities: {
    living_cost: {
      monthly_cost: string;
      currency_symbol: string;
    };
    types_of_opportunities_during_education: string;
    approximate_monthly_earnings_during_education: string;
    types_of_opportunities_after_education: string;
    approximate_monthly_earnings_after_education: string;
    pathway_to_passport_website_link: string;
  };
  scholarship_opportunities: Array<{
    scholarship_name: string;
    scholarship_type: string;
    scholarship_website_link: string;
    scholarship_benefits: {
      university_fee_waiver: string;
      stipend: {
        amount: string;
        currency_symbol: string;
      };
      health_insurance: string;
      air_tickets: string;
    };
    scholarship_requirements: {
      english_proficiency_requirement: {
        ielts: string;
        tofel: string;
        pte: string;
      };
      gre_score: string;
      gmat_score: string;
      sat: string;
      gat: string;
      master_cgpa: string;
      bachelors_cgpa: string;
      a_levels: string;
      o_levels: string;
      need_based_scholarship: {
        property: string;
        annual_income: string;
        family_registration_certificate: string;
      };
      online_calculator_link: string;
    };
  }>;
  support_information: {
    support_email: string;
    support_phone_number: string;
  };
}

const ResponsePage: React.FC = () => {
  const [data, setData] = useState<UniversityDetails[] | null>(null);
  const [hasFetched, setHasFetched] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(0);

  useEffect(() => {
    if (!hasFetched) {
      const responseData = localStorage.getItem('response');
      if (responseData) {
        setData(JSON.parse(responseData));
        setHasFetched(true);
      } else {
        const exampleData: UniversityDetails[] = [
          {
            educational_information: {
              university_name: 'University of Oxford',
              country: 'United Kingdom',
              state: 'England',
              city_name: 'Oxford',
              university_rank: '1',
            },
            program_information: {
              program_name: 'Computer Science',
              program_duration: '3 years',
              subject_rank: '1',
              faculty_department_name: 'Department of Computer Science',
              university_fee_home_currency: '£27,000',
            },
            application_requirements: {
              age_limit: 'None',
              documents_required: {
                passport: 'Yes',
                academic_transcripts: 'Yes',
                cv: 'Yes',
                motivation_letter: 'Yes',
                recommendation_letters: 'Yes',
              },
              application_link: 'https://www.ox.ac.uk/admissions/undergraduate',
              support_email: 'admissions@ox.ac.uk',
              support_phone_number: '+44 1865 288000',
              percentage_chances_of_admission: '17%',
            },
            educational_assessment_scores: {
              english_proficiency_requirement: {
                ielts: '7.5',
                tofel: '110',
                pte: '76',
              },
              gre_score_required: 'No',
              gmat_score_required: 'No',
              sat: 'No',
              gat: 'No',
              master_cgpa: 'N/A',
              bachelors_cgpa: 'N/A',
              a_levels: 'AAA',
              international_baccalaureate: '38',
              o_levels: 'A',
            },
            embassy_requirements_for_visa_issuance: {
              english_proficiency_requirement: {
                ielts: '7.5',
                tofel: '110',
                pte: '76',
              },
              blocked_account_requirement: {
                amount: 'N/A',
                currency: 'N/A',
              },
              proof_of_funds_requirement: '£27,000',
              visa_laws_link: 'https://www.gov.uk/student-visa',
            },
            earning_opportunities: {
              living_cost: {
                monthly_cost: '£1,200',
                currency_symbol: '£',
              },
              types_of_opportunities_during_education: 'Part-time jobs',
              approximate_monthly_earnings_during_education: '£500',
              types_of_opportunities_after_education: 'Graduate jobs',
              approximate_monthly_earnings_after_education: '£2,500',
              pathway_to_passport_website_link:
                'https://www.gov.uk/browse/visas-immigration',
            },
            scholarship_opportunities: [
              {
                scholarship_name: 'Rhodes Scholarship',
                scholarship_type: 'Merit-based',
                scholarship_website_link:
                  'https://www.rhodeshouse.ox.ac.uk/scholarships/',
                scholarship_benefits: {
                  university_fee_waiver: 'Full',
                  stipend: {
                    amount: '£15,000',
                    currency_symbol: '£',
                  },
                  health_insurance: 'Yes',
                  air_tickets: 'Yes',
                },
                scholarship_requirements: {
                  english_proficiency_requirement: {
                    ielts: '7.5',
                    tofel: '110',
                    pte: '76',
                  },
                  gre_score: 'No',
                  gmat_score: 'No',
                  sat: 'No',
                  gat: 'No',
                  master_cgpa: 'N/A',
                  bachelors_cgpa: '3.7',
                  a_levels: 'AAA',
                  o_levels: 'A',
                  need_based_scholarship: {
                    property: 'N/A',
                    annual_income: 'N/A',
                    family_registration_certificate: 'N/A',
                  },
                  online_calculator_link:
                    'https://www.rhodeshouse.ox.ac.uk/scholarships/application-overview/',
                },
              },
            ],
            support_information: {
              support_email: 'support@ox.ac.uk',
              support_phone_number: '+44 1865 288000',
            },
          },
          {
            educational_information: {
              university_name: 'Stanford University',
              country: 'United States',
              state: 'California',
              city_name: 'Stanford',
              university_rank: '2',
            },
            program_information: {
              program_name: 'Computer Science',
              program_duration: '4 years',
              subject_rank: '2',
              faculty_department_name: 'Department of Computer Science',
              university_fee_home_currency: '$56,000',
            },
            application_requirements: {
              age_limit: 'None',
              documents_required: {
                passport: 'Yes',
                academic_transcripts: 'Yes',
                cv: 'Yes',
                motivation_letter: 'Yes',
                recommendation_letters: 'Yes',
              },
              application_link: 'https://admission.stanford.edu/',
              support_email: 'admission@stanford.edu',
              support_phone_number: '+1 650-723-2091',
              percentage_chances_of_admission: '5%',
            },
            educational_assessment_scores: {
              english_proficiency_requirement: {
                ielts: '7.0',
                tofel: '100',
                pte: '70',
              },
              gre_score_required: 'No',
              gmat_score_required: 'No',
              sat: 'Yes',
              gat: 'No',
              master_cgpa: 'N/A',
              bachelors_cgpa: 'N/A',
              a_levels: 'AAA',
              international_baccalaureate: '40',
              o_levels: 'A',
            },
            embassy_requirements_for_visa_issuance: {
              english_proficiency_requirement: {
                ielts: '7.0',
                tofel: '100',
                pte: '70',
              },
              blocked_account_requirement: {
                amount: 'N/A',
                currency: 'N/A',
              },
              proof_of_funds_requirement: '$56,000',
              visa_laws_link:
                'https://travel.state.gov/content/travel/en/us-visas/study.html',
            },
            earning_opportunities: {
              living_cost: {
                monthly_cost: '$2,000',
                currency_symbol: '$',
              },
              types_of_opportunities_during_education:
                'Part-time jobs, internships',
              approximate_monthly_earnings_during_education: '$800',
              types_of_opportunities_after_education: 'Graduate jobs',
              approximate_monthly_earnings_after_education: '$5,000',
              pathway_to_passport_website_link:
                'https://travel.state.gov/content/travel/en/us-visas/study.html',
            },
            scholarship_opportunities: [
              {
                scholarship_name: 'Knight-Hennessy Scholars',
                scholarship_type: 'Merit-based',
                scholarship_website_link:
                  'https://knight-hennessy.stanford.edu/',
                scholarship_benefits: {
                  university_fee_waiver: 'Full',
                  stipend: {
                    amount: '$20,000',
                    currency_symbol: '$',
                  },
                  health_insurance: 'Yes',
                  air_tickets: 'Yes',
                },
                scholarship_requirements: {
                  english_proficiency_requirement: {
                    ielts: '7.0',
                    tofel: '100',
                    pte: '70',
                  },
                  gre_score: 'No',
                  gmat_score: 'No',
                  sat: 'Yes',
                  gat: 'No',
                  master_cgpa: 'N/A',
                  bachelors_cgpa: '3.7',
                  a_levels: 'AAA',
                  o_levels: 'A',
                  need_based_scholarship: {
                    property: 'N/A',
                    annual_income: 'N/A',
                    family_registration_certificate: 'N/A',
                  },
                  online_calculator_link:
                    'https://knight-hennessy.stanford.edu/admission/eligibility',
                },
              },
            ],
            support_information: {
              support_email: 'support@stanford.edu',
              support_phone_number: '+1 650-723-2091',
            },
          },
        ];
        localStorage.setItem('response', JSON.stringify(exampleData));
        setData(exampleData);
        setHasFetched(true);
      }
    }
  }, [hasFetched]);

  const handleKey = (index: number) => {
    setSelectedIndex(index);
  };

  const selectedUniversity =
    data && selectedIndex !== null ? data[selectedIndex] : null;

  return (
    <div className="w-full mx-auto">
      <div className="relative h-auto">
        <div className="relative z-10 mb-8 ">
          <div className="relative bottom-0 top-0 bg-cover bg-center">
            <Navbar />
            <div>
          <div className="relative mt-28 flex flex-col">
          </div>
            </div>
            <div className="absolute w-full -bottom-36 py-12 bg-transparent rounded-lg ">
              <div className="w-full flex flex-rows-2 sm:flex-rows-2 md:flex-rows-2 justify-center gap-6">
                {data?.map(
                  (uni, index) =>
                    uni?.educational_information && (
                      <div
                        key={index}
                        className={`cursor-pointer p-6 w-96 text-center rounded-lg shadow-md border transform transition-transform hover:scale-105 ${
                          selectedIndex === index
                            ? 'bg-yellow-200 border-yellow-500'
                            : 'bg-white border-gray-300'
                        }`}
                        onClick={() => handleKey(index)}
                      >
                        <h2 className="text-xl font-bold text-gray-800">
                          {uni.educational_information.country}
                        </h2>
                        <p className="text-gray-600">
                          {uni.educational_information.university_name}
                        </p>
                      </div>
                    )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <header className="relative mt-36 mb-12">
        <h1 className="text-5xl font-bold text-center text-[#FFB806] ">
          University Information
        </h1>
      </header>
      {selectedUniversity ? (
        <div className="space-y-8 max-w-7xl mx-auto">
          <div className="bg-white p-8 rounded-lg shadow-lg border border-gray-300">
            <h2 className="text-3xl font-bold mb-6 text-center text-[#FFB806] ">
              University Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Name
                </label>
                <p className="p-4 bg-gray-100 rounded-md text-black">
                  {selectedUniversity.educational_information.university_name}
                </p>
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Country
                </label>
                <p className="p-4 bg-gray-100 rounded-md text-black">
                  {selectedUniversity.educational_information.country}
                </p>
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  State
                </label>
                <p className="p-4 bg-gray-100 rounded-md text-black">
                  {selectedUniversity.educational_information.state}
                </p>
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  City
                </label>
                <p className="p-4 bg-gray-100 rounded-md text-black">
                  {selectedUniversity.educational_information.city_name}
                </p>
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  University Rank
                </label>
                <p className="p-4 bg-gray-100 rounded-md text-black">
                  {selectedUniversity.educational_information.university_rank}
                </p>
              </div>
            </div>
            <h2 className="text-3xl font-bold mt-8 mb-6 text-center text-[#FFB806]">
              Program Information
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Name
                </label>
                <p className="p-4 bg-gray-100 rounded-md text-black">
                  {selectedUniversity.program_information.program_name}
                </p>
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Duration
                </label>
                <p className="p-4 bg-gray-100 rounded-md text-black">
                  {selectedUniversity.program_information.program_duration}
                </p>
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Subject Rank
                </label>
                <p className="p-4 bg-gray-100 rounded-md text-black">
                  {selectedUniversity.program_information.subject_rank}
                </p>
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Faculty/Department
                </label>
                <p className="p-4 bg-gray-100 rounded-md text-black">
                  {selectedUniversity.program_information.faculty_department_name}
                </p>
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Annual Fee (Home Currency)
                </label>
                <p className="p-4 bg-gray-100 rounded-md text-black">
                  {selectedUniversity.program_information.university_fee_home_currency}
                </p>
              </div>
            </div>
            <h2 className="text-3xl font-bold mt-8 mb-6 text-center text-[#FFB806]">
              Application Requirements
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Age Limit
                </label>
                <p className="p-4 bg-gray-100 rounded-md text-black">
                  {selectedUniversity.application_requirements.age_limit}
                </p>
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Documents Required
                </label>
                <ul className="list-disc list-inside p-4 bg-gray-100 rounded-md text-black">
                  <li>
                  Passport: {selectedUniversity.application_requirements.documents_required.passport}
                  </li>
                  <li>
                  Academic_Transcripts: {selectedUniversity.application_requirements.documents_required.academic_transcripts}
                  </li>
                  <li>
                  CV: {selectedUniversity.application_requirements.documents_required.cv}
                  </li>
                  <li>
                  Motivation_Letter: {selectedUniversity.application_requirements.documents_required.motivation_letter}
                  </li>
                  <li>
                  Recommendation_Letter: {selectedUniversity.application_requirements.documents_required.recommendation_letters}
                  </li>
                </ul>
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Application Link
                </label>
                <p className="p-4 bg-gray-100 rounded-md text-black">
                  <a
                    href={selectedUniversity.application_requirements.application_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-600 underline"
                  >
                    {selectedUniversity.application_requirements.application_link}
                  </a>
                </p>
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Support Email
                </label>
                <p className="p-4 bg-gray-100 rounded-md text-black">
                  {selectedUniversity.application_requirements.support_email}
                </p>
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Support Phone Number
                </label>
                <p className="p-4 bg-gray-100 rounded-md text-black">
                  {selectedUniversity.application_requirements.support_phone_number}
                </p>
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Chances of Admission
                </label>
                <p className="p-4 bg-gray-100 rounded-md text-black">
                  {selectedUniversity.application_requirements.percentage_chances_of_admission}
                </p>
              </div>
            </div>
            <h2 className="text-3xl font-bold mt-8 mb-6 text-center text-[#FFB806]">
              Educational Assessment Scores
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  IELTS
                </label>
                <p className="p-4 bg-gray-100 rounded-md text-black">
                  {selectedUniversity.educational_assessment_scores.english_proficiency_requirement.ielts}
                </p>
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  TOEFL
                </label>
                <p className="p-4 bg-gray-100 rounded-md text-black">
                  {selectedUniversity.educational_assessment_scores.english_proficiency_requirement.tofel}
                </p>
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  PTE
                </label>
                <p className="p-4 bg-gray-100 rounded-md text-black">
                  {selectedUniversity.educational_assessment_scores.english_proficiency_requirement.pte}
                </p>
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  GRE
                </label>
                <p className="p-4 bg-gray-100 rounded-md text-black">
                  {selectedUniversity.educational_assessment_scores.gre_score_required}
                </p>
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  GMAT
                </label>
                <p className="p-4 bg-gray-100 rounded-md text-black">
                  {selectedUniversity.educational_assessment_scores.gmat_score_required}
                </p>
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  SAT
                </label>
                <p className="p-4 bg-gray-100 rounded-md text-black">
                  {selectedUniversity.educational_assessment_scores.sat}
                </p>
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  GAT
                </label>
                <p className="p-4 bg-gray-100 rounded-md text-black">
                  {selectedUniversity.educational_assessment_scores.gat}
                </p>
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Master's CGPA
                </label>
                <p className="p-4 bg-gray-100 rounded-md text-black">
                  {selectedUniversity.educational_assessment_scores.master_cgpa}
                </p>
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Bachelor's CGPA
                </label>
                <p className="p-4 bg-gray-100 rounded-md text-black">
                  {selectedUniversity.educational_assessment_scores.bachelors_cgpa}
                </p>
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  A Levels
                </label>
                <p className="p-4 bg-gray-100 rounded-md text-black">
                  {selectedUniversity.educational_assessment_scores.a_levels}
                </p>
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  International Baccalaureate
                </label>
                <p className="p-4 bg-gray-100 rounded-md text-black">
                  {selectedUniversity.educational_assessment_scores.international_baccalaureate}
                </p>
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  O Levels
                </label>
                <p className="p-4 bg-gray-100 rounded-md text-black">
                  {selectedUniversity.educational_assessment_scores.o_levels}
                </p>
              </div>
            </div>
            <h2 className="text-3xl font-bold mt-8 mb-6 text-center text-[#FFB806]">
              Embassy Requirements for Visa Issuance
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  IELTS (Visa)
                </label>
                <p className="p-4 bg-gray-100 rounded-md text-black">
                  {selectedUniversity.embassy_requirements_for_visa_issuance.english_proficiency_requirement.ielts}
                </p>
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  TOEFL (Visa)
                </label>
                <p className="p-4 bg-gray-100 rounded-md text-black">
                  {selectedUniversity.embassy_requirements_for_visa_issuance.english_proficiency_requirement.tofel}
                </p>
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  PTE (Visa)
                </label>
                <p className="p-4 bg-gray-100 rounded-md text-black">
                  {selectedUniversity.embassy_requirements_for_visa_issuance.english_proficiency_requirement.pte}
                </p>
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Blocked Account Amount
                </label>
                <p className="p-4 bg-gray-100 rounded-md text-black">
                  {selectedUniversity.embassy_requirements_for_visa_issuance.blocked_account_requirement.amount}{' '}
                </p>
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Proof of Funds Requirement
                </label>
                <p className="p-4 bg-gray-100 rounded-md text-black">
                  {selectedUniversity.embassy_requirements_for_visa_issuance.proof_of_funds_requirement}
                </p>
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Visa Laws Link
                </label>
                <p className="p-4 bg-gray-100 rounded-md text-black">
                  <a
                    href={selectedUniversity.embassy_requirements_for_visa_issuance.visa_laws_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-600 underline"
                  >
                    {selectedUniversity.embassy_requirements_for_visa_issuance.visa_laws_link}
                  </a>
                </p>
              </div>
            </div>
            <h2 className="text-3xl font-bold mt-8 mb-6 text-center text-[#FFB806]">
              Earning Opportunities
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Monthly Living Cost
                </label>
                <p className="p-4 bg-gray-100 rounded-md text-black">
                  {selectedUniversity.earning_opportunities.living_cost.monthly_cost}{' '}
                </p>
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Opportunities During Education
                </label>
                <p className="p-4 bg-gray-100 rounded-md text-black">
                  {selectedUniversity.earning_opportunities.types_of_opportunities_during_education}
                </p>
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Monthly Earnings During Education
                </label>
                <p className="p-4 bg-gray-100 rounded-md text-black">
                  {selectedUniversity.earning_opportunities.approximate_monthly_earnings_during_education}
                </p>
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Opportunities After Education
                </label>
                <p className="p-4 bg-gray-100 rounded-md text-black">
                  {selectedUniversity.earning_opportunities.types_of_opportunities_after_education}
                </p>
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Monthly Earnings After Education
                </label>
                <p className="p-4 bg-gray-100 rounded-md text-black">
                  {selectedUniversity.earning_opportunities.approximate_monthly_earnings_after_education}
                </p>
              </div>
            </div>
            <h2 className="text-3xl font-bold mt-8 mb-6 text-center text-[#FFB806]">
              Scholarship Opportunities
            </h2>
            <div className="w-full ">
  {selectedUniversity.scholarship_opportunities.map((scholarship, index) => (
    <div key={index} className="col-span-3 md:col-span-1">
      <div className="bg-white p-6 rounded-lg">
        <h3 className="text-2xl font-bold mb-4 text-center text-yellow-500">
          {scholarship.scholarship_name}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Type
            </label>
            <p className="p-4 bg-gray-100 rounded-md text-black">
              {scholarship.scholarship_type}
            </p>
          </div>
        </div>
        <h2 className="text-2xl font-bold mt-8 mb-6 text-center text-yellow-500">
          Benefits of Scolarship
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Fee Waiver
            </label>
            <p className="p-4 bg-gray-100 rounded-md text-black">
              {scholarship.scholarship_benefits.university_fee_waiver}
            </p>
          </div>
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Stipend
            </label>
            <p className="p-4 bg-gray-100 rounded-md text-black">
              {scholarship.scholarship_benefits.stipend.amount}{' '}
            </p>
          </div>
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Health Insurance
            </label>
            <p className="p-4 bg-gray-100 rounded-md text-black">
              {scholarship.scholarship_benefits.health_insurance}
            </p>
          </div>
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Air Tickets
            </label>
            <p className="p-4 bg-gray-100 rounded-md text-black">
              {scholarship.scholarship_benefits.air_tickets}
            </p>
          </div>
        </div>

        <h2 className="text-2xl font-bold mt-8 mb-6 text-center text-yellow-500">
         Scolarship Requirements
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              IELTS
            </label>
            <p className="p-4 bg-gray-100 rounded-md text-black">
              {scholarship.scholarship_requirements.english_proficiency_requirement.ielts}
            </p>
          </div>
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              TOEFL
            </label>
            <p className="p-4 bg-gray-100 rounded-md text-black">
              {scholarship.scholarship_requirements.english_proficiency_requirement.tofel}
            </p>
          </div>
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              PTE
            </label>
            <p className="p-4 bg-gray-100 rounded-md text-black">
              {scholarship.scholarship_requirements.english_proficiency_requirement.pte}
            </p>
          </div>
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              GRE
            </label>
            <p className="p-4 bg-gray-100 rounded-md text-black">
              {scholarship.scholarship_requirements.gre_score}
            </p>
          </div>
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              GMAT
            </label>
            <p className="p-4 bg-gray-100 rounded-md text-black">
              {scholarship.scholarship_requirements.gmat_score}
            </p>
          </div>
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              SAT
            </label>
            <p className="p-4 bg-gray-100 rounded-md text-black">
              {scholarship.scholarship_requirements.sat}
            </p>
          </div>
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              GAT
            </label>
            <p className="p-4 bg-gray-100 rounded-md text-black">
              {scholarship.scholarship_requirements.gat}
            </p>
          </div>
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Master's CGPA
            </label>
            <p className="p-4 bg-gray-100 rounded-md text-black">
              {scholarship.scholarship_requirements.master_cgpa}
            </p>
          </div>
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Bachelor's CGPA
            </label>
            <p className="p-4 bg-gray-100 rounded-md text-black">
              {scholarship.scholarship_requirements.bachelors_cgpa}
            </p>
          </div>
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              A Levels
            </label>
            <p className="p-4 bg-gray-100 rounded-md text-black">
              {scholarship.scholarship_requirements.a_levels}
            </p>
          </div>
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              O Levels
            </label>
            <p className="p-4 bg-gray-100 rounded-md text-black">
              {scholarship.scholarship_requirements.o_levels}
            </p>
          </div>
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Legal Criteria
            </label>
            <ul className="list-disc list-inside bg-gray-100 rounded-md p-4">
              <li className="text-black">Property: {scholarship.scholarship_requirements.need_based_scholarship.property}</li>
              <li className="text-black">Annual Income: {scholarship.scholarship_requirements.need_based_scholarship.annual_income}</li>
              <li className="text-black">Family Registration Certificate: {scholarship.scholarship_requirements.need_based_scholarship.family_registration_certificate}</li>
            </ul>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                </div>
              </div>
            </div>
          ))}
        </div>
            <h2 className="text-3xl font-bold mt-8 mb-6 text-center text-[#FFB806]">
              Support Information
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Support Email
                </label>
                <p className="p-4 bg-gray-100 rounded-md text-black">
                  {selectedUniversity.support_information.support_email}
                </p>
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Support Phone Number
                </label>
                <p className="p-4 bg-gray-100 rounded-md text-black">
                  {selectedUniversity.support_information.support_phone_number}
                </p>
              </div>
            </div>
          </div>
        </div>

      ) : (
        <p className="text-center text-gray-500">Loading...</p>
      )}
    </div>
  );
};


export default ResponsePage;
