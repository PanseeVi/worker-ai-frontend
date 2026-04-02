"use client";

import Link from "next/link";
import { useState } from "react";

export default function Landing() {
  const [email, setEmail] = useState("");

  const features = [
    {
      icon: "⚙️",
      title: "Cấu hình linh hoạt",
      description:
        "Tạo và quản lý các workflow tùy chỉnh với JSON config đơn giản",
    },
    {
      icon: "🤖",
      title: "AI-Powered",
      description: "Tích hợp LLM (Groq, OpenAI) để tạo nội dung thông minh",
    },
    {
      icon: "🔧",
      title: "Công cụ đa dạng",
      description:
        "Hỗ trợ nhiều tool: Search, Save File, Generate, Validate,...",
    },
    {
      icon: "📊",
      title: "Tracking & Logging",
      description: "Theo dõi từng bước thực thi với chi tiết đầy đủ",
    },
    {
      icon: "⚡",
      title: "Hiệu suất cao",
      description: "Xử lý hàng loạt công việc nhanh chóng với dynamic loading",
    },
    {
      icon: "🎨",
      title: "Giao diện tính năng",
      description: "UI hiện đại, responsive, dễ sử dụng trên mọi thiết bị",
    },
  ];

  const steps = [
    {
      number: "1",
      title: "Chọn Cấu hình",
      description: "Lựa chọn hoặc tạo một workflow từ bộ sưu tập có sẵn",
      details: [
        "Blog Writer - Viết article tự động",
        "Content Writer - Tạo nội dung đa dạng",
        "Custom Workflow - Tùy chỉnh theo nhu cầu",
      ],
    },
    {
      number: "2",
      title: "Nhập thông tin",
      description: "Điền các thông số đầu vào cần thiết cho workflow",
      details: ["Topic/Chủ đề", "Style/Phong cách viết", "Word count/Độ dài"],
    },
    {
      number: "3",
      title: "Chạy Worker",
      description: "Bấm nút Run để bắt đầu quá trình tạo nội dung",
      details: ["Xem realtime logs", "Theo dõi từng bước", "Xử lý tự động"],
    },
    {
      number: "4",
      title: "Nhận kết quả",
      description: "Lấy nội dung đã tạo và lưu lại hoặc xuất ra file",
      details: [
        "Nội dung chất lượng cao",
        "Tối ưu hóa tự động",
        "Sẵn sàng xuất bản",
      ],
    },
  ];

  const useCases = [
    {
      title: "Viết Blog",
      description: "Tạo article SEO-friendly với research tự động",
      icon: "📝",
    },
    {
      title: "Marketing Copy",
      description: "Viết email, ads, landing page description",
      icon: "📢",
    },
    {
      title: "Content Hub",
      description: "Xây dựng content library với quy mô lớn",
      icon: "📚",
    },
    {
      title: "Tự động hóa",
      description: "Tích hợp với hệ thống khác qua API",
      icon: "🔗",
    },
  ];

  return (
    <div className='min-h-screen bg-white'>
      {/* Navigation */}
      <nav className='fixed top-0 w-full bg-white bg-opacity-95 backdrop-blur z-50 border-b border-gray-100'>
        <div className='max-w-7xl mx-auto px-6 py-4 flex justify-between items-center'>
          <div className='text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent'>
            Worker AI
          </div>
          <Link
            href='/dashboard'
            className='px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition'
          >
            Bắt đầu
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className='pt-32 pb-20 px-6 bg-gradient-to-br from-blue-50 via-white to-indigo-50'>
        <div className='max-w-6xl mx-auto text-center'>
          <h1 className='text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-600 bg-clip-text text-transparent'>
            Tạo nội dung với sức mạnh của AI
          </h1>
          <p className='text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed'>
            Nền tảng tự động hóa content toàn diện. Chỉ cần cấu hình workflow
            một lần, rồi tạo nội dung chất lượng cao không giới hạn.
          </p>
          <div className='flex gap-4 justify-center mb-12'>
            <Link
              href='/dashboard'
              className='px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:shadow-lg transition transform hover:scale-105 font-semibold'
            >
              Dùng thử ngay
            </Link>
            <button className='px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition font-semibold'>
              Xem Demo
            </button>
          </div>
          <div className='grid grid-cols-3 gap-8 max-w-2xl mx-auto'>
            <div>
              <div className='text-3xl font-bold text-blue-600'>∞</div>
              <p className='text-gray-600'>Nội dung không giới hạn</p>
            </div>
            <div>
              <div className='text-3xl font-bold text-blue-600'>⚡</div>
              <p className='text-gray-600'>Chỉ vài giây</p>
            </div>
            <div>
              <div className='text-3xl font-bold text-blue-600'>🎯</div>
              <p className='text-gray-600'>Chất lượng cao</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className='py-20 px-6'>
        <div className='max-w-6xl mx-auto'>
          <h2 className='text-4xl font-bold text-center mb-4 text-blue-600'>
            Tính năng nổi bật
          </h2>
          <p className='text-gray-600 text-center mb-16 max-w-2xl mx-auto'>
            Một nền tảng hoàn chỉnh với tất cả những gì bạn cần
          </p>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
            {features.map((feature, idx) => (
              <div
                key={idx}
                className='p-8 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-lg transition'
              >
                <div className='text-4xl mb-4'>{feature.icon}</div>
                <h3 className='text-xl font-semibold mb-3 text-blue-600'>
                  {feature.title}
                </h3>
                <p className='text-gray-600'>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Use Section */}
      <section className='py-20 px-6 bg-gray-50'>
        <div className='max-w-6xl mx-auto'>
          <h2 className='text-4xl font-bold text-center mb-16 text-blue-600'>
            Cách sử dụng
          </h2>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
            {steps.map((step, idx) => (
              <div key={idx} className='relative'>
                <div className='bg-white p-8 rounded-xl border border-gray-200 h-full'>
                  <div className='absolute -top-6 left-6 w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-lg'>
                    {step.number}
                  </div>
                  <h3 className='text-xl font-semibold mt-6 mb-3 text-blue-600'>
                    {step.title}
                  </h3>
                  <p className='text-gray-600 mb-6'>{step.description}</p>
                  <ul className='space-y-2'>
                    {step.details.map((detail, i) => (
                      <li key={i} className='flex items-start gap-2 text-sm'>
                        <span className='text-blue-600 mt-1'>▸</span>
                        <span className='text-blue-600'>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                {idx < steps.length - 1 && (
                  <div className='hidden lg:block absolute top-1/2 -right-3 w-6 h-1 bg-gradient-to-r from-blue-600 to-indigo-600'></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className='py-20 px-6'>
        <div className='max-w-6xl mx-auto'>
          <h2 className='text-4xl font-bold text-center mb-16 text-blue-600'>
            Trường hợp sử dụng
          </h2>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
            {useCases.map((useCase, idx) => (
              <div
                key={idx}
                className='p-8 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 hover:shadow-lg transition'
              >
                <div className='text-4xl mb-4'>{useCase.icon}</div>
                <h3 className='text-lg font-semibold mb-2 text-blue-600'>
                  {useCase.title}
                </h3>
                <p className='text-gray-600 text-sm'>{useCase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Example Config Section */}
      <section className='py-20 px-6 bg-gray-50'>
        <div className='max-w-6xl mx-auto'>
          <h2 className='text-4xl font-bold text-center mb-8 text-blue-600'>
            Ví dụ workflow
          </h2>
          <div className='bg-white rounded-xl border border-gray-200 overflow-hidden'>
            <div className='bg-gradient-to-r from-gray-900 to-gray-800 text-gray-100 p-4 font-mono text-sm'>
              worker-ai-frontend/configs/blog_writer.json
            </div>
            <pre className='p-8 overflow-x-auto text-sm text-gray-700 bg-gray-50'>
              {`{
  "name": "blog_writer",
  "description": "Viết article blog tự động",
  "steps": [
    {
      "name": "build_prompt",
      "tool": "build_prompt",
      "params": {
        "template": "Write a blog about {topic} in {style} style"
      }
    },
    {
      "name": "generate",
      "tool": "generate",
      "params": {
        "model": "mixtral-8x7b-32768"
      }
    },
    {
      "name": "save",
      "tool": "save_file",
      "params": {
        "filename": "{topic}_article.md"
      }
    }
  ]
}`}
            </pre>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className='py-20 px-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white'>
        <div className='max-w-4xl mx-auto text-center'>
          <h2 className='text-4xl font-bold mb-6 text-white'>
            Sẵn sàng tạo nội dung?
          </h2>
          <p className='text-xl mb-8 opacity-90'>
            Bắt đầu tạo nội dung chất lượng cao ngay hôm nay, không cần thẻ tín
            dụng
          </p>
          <div className='flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto mb-8'>
            <input
              type='email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder='Email của bạn'
              className='px-6 py-3 rounded-lg text-gray-900 flex-1 focus:outline-none focus:ring-2 focus:ring-blue-300'
            />
            <Link
              href='/dashboard'
              className='px-8 py-3 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition font-semibold'
            >
              Bắt đầu
            </Link>
          </div>
          <p className='text-sm opacity-75'>
            ✓ Chạy ngay trên máy của bạn • ✓ Không yêu cầu API key • ✓ Hoàn toàn
            miễn phí
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className='bg-gray-900 text-gray-400 py-12 px-6'>
        <div className='max-w-6xl mx-auto text-center'>
          <p className='mb-4'>Worker AI System - Tạo nội dung thông minh</p>
          <p className='text-sm'>© 2026 Worker AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
