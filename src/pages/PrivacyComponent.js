import React from 'react';
import '../css/privcy.css';

const PrivacyPolicy = () => {
    return (
        <div className="container py-5 my-5" dir="rtl">
            <div className="privacy-card mt-4 shadow-sm rounded-4 overflow-hidden">

                {/* Header */}
                <div className="privacy-header text-center text-white py-4">
                    <p className="mb-0 fw-bold">
                        <h1 className='mb-3'><i class="fas fa-shield-alt"></i> حفاظت از اطلاعات شما</h1>
                        <p><i className="fas fa-lock"></i> حریم خصوصی شما، تعهد همیشگی ما</p>
                    </p>
                </div>

                {/* Body */}
                <div className="privacy-body p-4 p-md-5">
                    
                    {/* Row 1 */}
                    <div className="row align-items-center mb-4">
                        <div className="col-md-3 mb-3 mb-md-0">
                            <div className="privacy-title-right">
                                <i className="fas fa-user-shield fs-3 mb-2"></i>
                                <h6 className="fw-bold m-0">حفاظت از اطلاعات شما</h6>
                            </div>
                        </div>
                        <div className="col-md-9">
                            <div className="privacy-text-content p-3 border-primary-right rounded-4">
                                در شیوانگار، ما به حفظ حریم خصوصی و امنیت اطلاعات شخصی شما اهمیت ویژه‌ای می‌دهیم. هنگام ثبت‌نام، تنها شماره موبایل شما دریافت می‌شود. اما برای ایجاد سند، ما نیاز به برخی اطلاعات اضافی داریم که شامل مشخصات محل تحصیل، نام و نام خانوادگی، نام و نام خانوادگی استادان راهنما و مشاور است. این اطلاعات به ما کمک می‌کند تا تجربه‌ای سریع‌تر و راحت‌تر برای شما فراهم کنیم و همچنین اطمینان حاصل کنیم که اسناد ایجاد شده به درستی به شما و اعضای تیم پژوهشی تان نسبت داده می‌شوند.
                            </div>
                        </div>
                    </div>

                    {/* Row 2 */}
                    <div className="row align-items-center mb-4 flex-md-row-reverse">
                        <div className="col-md-3 mb-3 mb-md-0">
                            <div className="privacy-title-left">
                                <i className="fas fa-chart-line fs-3 mb-2"></i>
                                <h6 className="fw-bold m-0">استفاده از اطلاعات</h6>
                            </div>
                        </div>
                        <div className="col-md-9 text-md-end">
                            <div className="privacy-text-content p-3 border-primary-left rounded-4">
                                اطلاعات جمع‌آوری‌شده تنها برای اهداف زیر استفاده می‌شود:<br />
                                • تسهیل فرآیند ایجاد سند: با ذخیره‌سازی اطلاعات شما، در دفعات بعدی می‌توانیم برخی از فیلدها را به‌طور خودکار پر کنیم تا زمان کمتری صرف کنید.<br />
                                • شناسایی و اعتبارسنجی: اطمینان از اینکه اسناد ایجاد شده به درستی به شما و اعضای تیم پژوهشی تان نسبت داده شده و امکان استفاده از سند برای دیگران وجود ندارد.
                            </div>
                        </div>
                    </div>

                    {/* Row 3 */}
                    <div className="row align-items-center mb-4">
                        <div className="col-md-3 mb-3 mb-md-0">
                            <div className="privacy-title-right">
                                <i className="fas fa-eye-slash fs-3 mb-2"></i>
                                <h6 className="fw-bold m-0">عدم افشای اطلاعات</h6>
                            </div>
                        </div>
                        <div className="col-md-9">
                            <div className="privacy-text-content p-3 border-primary-right rounded-4">
                                ما متعهد هستیم که اطلاعات شخصی شما را به هیچ عنوان با شخص ثالثی به اشتراک نگذاریم. اطلاعات شما تنها در داخل سیستم ما ذخیره می‌شود و هیچ‌گونه دسترسی غیرمجاز به آن وجود نخواهد داشت. ما از روش‌های امنیتی پیشرفته برای حفاظت از داده‌های شما استفاده می‌کنیم تا از هرگونه نفوذ یا دسترسی غیرمجاز جلوگیری کنیم.
                            </div>
                        </div>
                    </div>

                    {/* Row 4 */}
                    <div className="row align-items-center mb-4 flex-md-row-reverse">
                        <div className="col-md-3 mb-3 mb-md-0">
                            <div className="privacy-title-left">
                                <i className="fas fa-sliders-h fs-3 mb-2"></i>
                                <h6 className="fw-bold m-0">حق انتخاب و کنترل</h6>
                            </div>
                        </div>
                        <div className="col-md-9 text-md-end">
                            <div className="privacy-text-content p-3 border-primary-left rounded-4">
                                شما حق دارید که هر زمان بخواهید، درخواست حذف یا ویرایش اطلاعات خود را داشته باشید. همچنین، اگر تمایل ندارید بخشی از اطلاعاتتان را با ما به اشتراک بگذارید، می‌توانید وارد حساب کاربری خود شده و از بخش ویرایش اطلاعات، موارد دلخواه را حذف نمایید. توجه داشته باشید که در این صورت قادر به استفاده از همه امکانات سایت نخواهید بود.
                            </div>
                        </div>
                    </div>

                    {/* Row 5 */}
                    <div className="row align-items-center mb-4">
                        <div className="col-md-3 mb-3 mb-md-0">
                            <div className="privacy-title-right">
                                <i className="fas fa-envelope fs-3 mb-2"></i>
                                <h6 className="fw-bold m-0">ارتباط با ما</h6>
                            </div>
                        </div>
                        <div className="col-md-9">
                            <div className="privacy-text-content p-3 border-primary-right rounded-4">
                                اگر سوال یا نگرانی خاصی درباره حریم خصوصی دارید، لطفاً با ما تماس بگیرید. ما همواره آماده پاسخگویی به سوالات شما هستیم.
                            </div>
                        </div>
                    </div>

                    {/* Row 6 */}
                    <div className="row align-items-center mb-4 flex-md-row-reverse">
                        <div className="col-md-3 mb-3 mb-md-0">
                            <div className="privacy-title-left">
                                <i className="fas fa-history fs-3 mb-2"></i>
                                <h6 className="fw-bold m-0">تغییرات در سیاست</h6>
                            </div>
                        </div>
                        <div className="col-md-9 text-md-end">
                            <div className="privacy-text-content p-3 border-primary-left rounded-4">
                                ما ممکن است این سیاست را در آینده تغییر دهیم تا با قوانین جدید یا تغییرات در رویه‌های کاری خود سازگار شویم. هرگونه تغییر در این سیاست از طریق وب‌سایت رسمی شیوانگار اطلاع رسانی خواهد شد.
                            </div>
                        </div>
                    </div>

                </div>

                {/* Footer */}
                <div className="privacy-footer bg-light border-top p-3 d-flex flex-column flex-md-row justify-content-center align-items-center text-secondary small">
                    <span><i className="fas fa-heart text-primary me-3"></i> پایبند به حریم خصوصی شما</span>
                    <span><i className="fas fa-shield-virus text-primary me-3"></i> امنیت پایدار</span>
                    <span><i className="far fa-calendar-alt text-primary me-3"></i> آخرین به‌روزرسانی: فروردین 1405</span>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicy;
