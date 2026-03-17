"use client"

import { useState } from "react";
import Image from "next/image";
import { ImageWithFallback } from "./components/ImageWithFallback";
import { Upload, Package, Truck, Instagram, Mail, MapPin } from 'lucide-react';

export default function Home() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    requests: '',
  });
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [selectedPosition, setSelectedPosition] = useState<'center' | 'side'>('center');

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }

  function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setUploadedImage(reader.result as string);
    reader.readAsDataURL(file);
  }

  function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log({ ...formData, uploadedImage, selectedPosition });
  }

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-md z-50 border-b border-border/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6">
          <div className="flex justify-between items-center">
            <div className="text-xl tracking-tight">miYao collection</div>
            <div className="flex gap-8">
              <a href="#how" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                How It Works
              </a>
              <a href="#design" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Design
              </a>
              <a href="#order" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Order
              </a>
            </div>
          </div>
        </div>
      </nav>

      <section className="pt-32 pb-24 lg:pt-48 lg:pb-40 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div className="space-y-8">
              <div className="space-y-6">
                <h1 className="text-4xl lg:text-6xl tracking-tight leading-tight" style={{ fontWeight: 300 }}>
                  Every Paw Becomes<br />a Collection.
                </h1>
                <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed" style={{ fontWeight: 300 }}>
                  당신의 고양이 발바닥 사진으로 완성되는,<br />
                  세상에 하나뿐인 티셔츠.
                </p>
              </div>
              <a
                href="#order"
                className="inline-block bg-primary text-primary-foreground px-10 py-4 hover:bg-primary/90 transition-all"
              >
                발바닥 사진 업로드하기
              </a>
            </div>
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1722310752951-4d459d28c678?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHRzaGlydCUyMG1pbmltYWwlMjBtb2NrdXB8ZW58MXx8fHwxNzcyNDI3NzIyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="miYao Collection T-shirt"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="how" className="py-24 lg:py-40 px-6 lg:px-12 bg-card">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl lg:text-5xl text-center mb-20 tracking-tight" style={{ fontWeight: 300 }}>
            How It Works
          </h2>
          <div className="grid md:grid-cols-3 gap-16 lg:gap-20">
            <div className="text-center space-y-6">
              <div className="w-20 h-20 mx-auto bg-secondary rounded-full flex items-center justify-center">
                <Upload className="w-9 h-9 text-foreground" strokeWidth={1.5} />
              </div>
              <div className="space-y-3">
                <h3 className="text-xl" style={{ fontWeight: 400 }}>
                  발바닥 사진 업로드
                </h3>
                <p className="text-muted-foreground leading-relaxed" style={{ fontWeight: 300 }}>
                  당신의 고양이 발바닥 사진을<br />
                  간편하게 업로드해주세요.
                </p>
              </div>
            </div>
            <div className="text-center space-y-6">
              <div className="w-20 h-20 mx-auto bg-secondary rounded-full flex items-center justify-center">
                <Package className="w-9 h-9 text-foreground" strokeWidth={1.5} />
              </div>
              <div className="space-y-3">
                <h3 className="text-xl" style={{ fontWeight: 400 }}>
                  로고 디자인 제작
                </h3>
                <p className="text-muted-foreground leading-relaxed" style={{ fontWeight: 300 }}>
                  전문 디자이너가<br />
                  감성적인 로고로 제작합니다.
                </p>
              </div>
            </div>
            <div className="text-center space-y-6">
              <div className="w-20 h-20 mx-auto bg-secondary rounded-full flex items-center justify-center">
                <Truck className="w-9 h-9 text-foreground" strokeWidth={1.5} />
              </div>
              <div className="space-y-3">
                <h3 className="text-xl" style={{ fontWeight: 400 }}>
                  티셔츠 제작 및 배송
                </h3>
                <p className="text-muted-foreground leading-relaxed" style={{ fontWeight: 300 }}>
                  프리미엄 소재의 티셔츠에<br />
                  정성껏 프린팅하여 배송해드립니다.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="design" className="py-24 lg:py-40 px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl lg:text-5xl text-center mb-20 tracking-tight" style={{ fontWeight: 300 }}>
            Design Preview
          </h2>
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
            <div className="space-y-6">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1666358085449-a10a39f33942?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwdHNoaXJ0JTIwaGFuZ2luZ3xlbnwxfHx8fDE3NzI0Mjc3MjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Center Logo Design"
                className="w-full h-auto"
              />
              <div className="text-center space-y-2">
                <h3 className="text-xl" style={{ fontWeight: 400 }}>중앙 로고 디자인</h3>
                <p className="text-sm text-muted-foreground" style={{ fontWeight: 300 }}>
                  티셔츠 중앙에 배치되는 메인 로고
                </p>
              </div>
            </div>
            <div className="space-y-6">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1770425177719-1e81b19e626c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXQlMjBwYXclMjBjbG9zZXVwfGVufDF8fHx8MTc3MjQyNzcyMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Side Logo Design"
                className="w-full h-auto"
              />
              <div className="text-center space-y-2">
                <h3 className="text-xl" style={{ fontWeight: 400 }}>측면 미니 로고</h3>
                <p className="text-sm text-muted-foreground" style={{ fontWeight: 300 }}>
                  가슴 측면에 배치되는 미니멀한 로고
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="order" className="py-24 lg:py-40 px-6 lg:px-12 bg-card">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl lg:text-5xl tracking-tight" style={{ fontWeight: 300 }}>
              Order Form
            </h2>
            <p className="text-muted-foreground" style={{ fontWeight: 300 }}>
              정보를 입력하시면 곧 연락드리겠습니다.
            </p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-3">
              <label htmlFor="name" className="block text-sm" style={{ fontWeight: 400 }}>
                이름
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="w-full px-5 py-4 bg-input-background border border-border focus:outline-none focus:border-foreground transition-colors"
                style={{ fontWeight: 300 }}
              />
            </div>

            <div className="space-y-3">
              <label htmlFor="phone" className="block text-sm" style={{ fontWeight: 400 }}>
                연락처
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                required
                className="w-full px-5 py-4 bg-input-background border border-border focus:outline-none focus:border-foreground transition-colors"
                style={{ fontWeight: 300 }}
              />
            </div>

            <div className="space-y-3">
              <label htmlFor="email" className="block text-sm" style={{ fontWeight: 400 }}>
                이메일
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full px-5 py-4 bg-input-background border border-border focus:outline-none focus:border-foreground transition-colors"
                style={{ fontWeight: 300 }}
              />
            </div>

            <div className="space-y-3">
              <label htmlFor="address" className="block text-sm" style={{ fontWeight: 400 }}>
                주소
              </label>
              <input
                type="text"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                required
                className="w-full px-5 py-4 bg-input-background border border-border focus:outline-none focus:border-foreground transition-colors"
                style={{ fontWeight: 300 }}
              />
            </div>

            <div className="space-y-3">
              <label htmlFor="paw-photo" className="block text-sm" style={{ fontWeight: 400 }}>
                고양이 발바닥 사진
              </label>
              <div className="relative">
                <input
                  type="file"
                  id="paw-photo"
                  accept="image/*"
                  onChange={handleImageUpload}
                  required
                  className="w-full px-5 py-4 bg-input-background border border-border focus:outline-none focus:border-foreground transition-colors cursor-pointer file:mr-4 file:py-2 file:px-4 file:border-0 file:bg-secondary file:text-foreground file:cursor-pointer"
                  style={{ fontWeight: 300 }}
                />
              </div>
              {uploadedImage && (
                <div className="mt-4">
                  <img src={uploadedImage} alt="Uploaded paw" className="w-32 h-32 object-cover rounded" />
                </div>
              )}
            </div>

            <div className="space-y-3">
              <label className="block text-sm" style={{ fontWeight: 400 }}>
                로고 위치 선택
              </label>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setSelectedPosition('center')}
                  className={`flex-1 py-4 border transition-colors ${
                    selectedPosition === 'center'
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-input-background border-border hover:border-foreground'
                  }`}
                  style={{ fontWeight: 300 }}
                >
                  중앙
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedPosition('side')}
                  className={`flex-1 py-4 border transition-colors ${
                    selectedPosition === 'side'
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-input-background border-border hover:border-foreground'
                  }`}
                  style={{ fontWeight: 300 }}
                >
                  측면
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <label htmlFor="requests" className="block text-sm" style={{ fontWeight: 400 }}>
                요청사항
              </label>
              <textarea
                id="requests"
                name="requests"
                value={formData.requests}
                onChange={handleInputChange}
                rows={4}
                className="w-full px-5 py-4 bg-input-background border border-border focus:outline-none focus:border-foreground transition-colors resize-none"
                style={{ fontWeight: 300 }}
                placeholder="추가 요청사항이 있으시면 자유롭게 작성해주세요."
              />
            </div>

            <button
              type="submit"
              className="w-full bg-primary text-primary-foreground py-5 hover:bg-primary/90 transition-colors"
              style={{ fontWeight: 400 }}
            >
              주문하기
            </button>
          </form>
        </div>
      </section>
       <section className="py-24 lg:py-40 px-6 lg:px-12">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <h2 className="text-3xl lg:text-5xl tracking-tight" style={{ fontWeight: 300 }}>
            Brand Story
          </h2>
          <div className="space-y-6 text-lg lg:text-xl text-muted-foreground leading-relaxed" style={{ fontWeight: 300 }}>
            <p>
              우리는 고양이와 함께한 순간을<br />
              단순한 유행이 아닌, 영원한 기록으로 남기고자 합니다.
            </p>
            <p>
              작고 소중한 발자국 하나하나가<br />
              당신만의 컬렉션이 되는 순간.
            </p>
            <p>
              miYao Collection은<br />
              일상 속 특별함을 담아내는 브랜드입니다.
            </p>
          </div>
        </div>
      </section>
       <footer className="border-t border-border py-16 px-6 lg:px-12 bg-card">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div className="space-y-4">
              <h3 className="text-lg" style={{ fontWeight: 400 }}>miYao Collection</h3>
              <p className="text-sm text-muted-foreground" style={{ fontWeight: 300 }}>
                Every Paw Becomes a Collection.
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="text-sm" style={{ fontWeight: 400 }}>Contact</h4>
              <div className="space-y-3 text-sm text-muted-foreground" style={{ fontWeight: 300 }}>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <a href="mailto:hello@miyao.com" className="hover:text-foreground transition-colors">
                    hello@miyao.com
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Instagram className="w-4 h-4" />
                  <a href="https://instagram.com/miyaocollection" className="hover:text-foreground transition-colors">
                    @miyaocollection
                  </a>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <h4 className="text-sm" style={{ fontWeight: 400 }}>Business Info</h4>
              <div className="text-sm text-muted-foreground space-y-2" style={{ fontWeight: 300 }}>
                <p>사업자등록번호: 000-00-00000</p>
                <p>대표: choi soo jeong</p>
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <p>서울특별시 용산구 회나무로12가길 13-4 3F</p>
                </div>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground" style={{ fontWeight: 300 }}>
            © 2026 miYao Collection. All rights reserved.
          </div>
        </div>
      </footer>

    </div>
  );
}
