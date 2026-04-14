import { Button, Card, Form, Row, Col, Input, DatePicker, Select, Checkbox, Progress } from 'antd';
import { message } from 'antd';
import { TripFormData } from '../types';
import { useState } from 'react';
import { useWatch } from 'antd/es/form/Form';
import { Dayjs } from 'dayjs';
import { useNavigate } from 'react-router-dom';
import { generateTripPlan } from '../services/api';
import '../assets/styles/Home.css';

type TripFormDataType = TripFormData & {
    start_date?: Dayjs;
    end_date?: Dayjs;
}

function Home() {

    console.log('Rendering Home component');

    const navigate = useNavigate();

    // 表单状态
    const [tripForm] = Form.useForm<TripFormDataType>();

    // 加载状态
    const [loading, setLoading] = useState(false);
    const [loadingStatus, setLoadingStatus] = useState('');

    // 加载进度
    const [loadProcess, setLoadProcess] = useState(0);

    const startDate = useWatch('start_date', tripForm);
    const endDate = useWatch('end_date', tripForm);
    let travelDays = 0;
    if (startDate && endDate) {
        travelDays = endDate.diff(startDate, "day") + 1;
    }

    const onFinish = async (tripFormData: TripFormDataType) => {

        setLoading(true);
        setLoadProcess(0);
        setLoadingStatus('正在分析您的需求...');

        const progressInterval = setInterval(() => {
            setLoadProcess(prev => {
                if (prev >= 100) {
                    clearInterval(progressInterval);
                    return 100;
                }
                prev = prev + 10;
                if (prev <= 30) {
                    setLoadingStatus('🔍 正在搜索景点...')
                } else if (prev <= 50) {
                    setLoadingStatus('🌤️ 正在查询天气...')
                } else if (prev <= 70) {
                    setLoadingStatus('🏨 正在推荐酒店...')
                } else {
                    setLoadingStatus('📋 正在生成行程计划...')
                }
                return prev;
            });
        }, 1000);

        try {
            const requestData: TripFormData = {
                city: tripFormData.city,
                start_date: tripFormData.start_date?.format('YYYY-MM-DD'),
                end_date: tripFormData.end_date?.format('YYYY-MM-DD'),
                travel_days: travelDays,
                transportation: tripFormData.transportation,
                accommodation: tripFormData.accommodation,
                preferences: tripFormData.preferences,
                free_text_input: tripFormData.free_text_input
            };
            console.log('Received values from form: ', requestData);

            const responseData = await generateTripPlan(requestData);

            clearInterval(progressInterval);
            setLoadProcess(100);
            setLoadingStatus('✅ 行程计划生成成功！正在跳转...');

            if (responseData.success && responseData.data) {
                // Handle the generated trip plan
                sessionStorage.setItem('tripPlan', JSON.stringify(responseData.data));
                message.success('行程计划生成成功！');

                navigate('/result')
            } else {
                setLoading(false);
                setLoadingStatus('');
                setLoadProcess(0);
                message.error(responseData.message || '生成失败')
            }

        } catch (error: any) {
            clearInterval(progressInterval);
            setLoading(false);
            setLoadingStatus('');
            setLoadProcess(0);
            message.error(error.message || '提交表单时发生错误');
            console.error('Error submitting form: ', error);
        }

    }

    const onFinishFailed = (errorInfo: any) => {
        console.log('Failed to submit form: ', errorInfo);
    }

    return (
        <div className="home-container">
            {/* 背景装饰 */}
            <div className="bg-decoration">
                <div className="circle circle-1"></div>
                <div className="circle circle-2"></div>
                <div className="circle circle-3"></div>
            </div>

            {/* 页面标题 */}
            <div className="page-header">
                <div className="icon-wrapper">
                    <span className="icon">✈️</span>
                </div>
                <h1 className="page-title">智能旅行助手</h1>
                <p className="page-subtitle">基于AI的个性化旅行规划,让每一次出行都完美无忧</p>
            </div>

            <Card className="form-card" variant="borderless">
                <Form layout="vertical" form={tripForm} onFinish={onFinish} onFinishFailed={onFinishFailed}>
                    {/* 第一步:目的地和日期 */}
                    <div className="form-section">
                        <div className="section-header">
                            <span className="section-icon">📍</span>
                            <span className="section-title">目的地与日期</span>
                        </div>

                        <Row gutter={24}>
                            <Col span={8}>
                                <Form.Item<TripFormDataType> label={<span className="form-label">目的地城市</span>}
                                    name="city"
                                    rules={[{ required: true, message: '请输入目的地城市' }]}>
                                    <Input placeholder="例如: 北京"
                                        size="large"
                                        className="custom-input"
                                        prefix={<span style={{ color: " #1890ff" }}>🏙️</span>} >
                                    </Input>
                                </Form.Item>
                            </Col>
                            <Col span={6}>
                                <Form.Item<TripFormDataType> label={<span className="form-label">开始日期</span>}
                                    name="start_date"
                                    rules={[{ required: true, message: '请输入开始日期' }]}>
                                    <DatePicker placeholder="选择开始日期"
                                        style={{ width: '100%' }}
                                        format="YYYY-MM-DD"
                                        className="custom-input" />
                                </Form.Item>
                            </Col>
                            <Col span={6}>
                                <Form.Item<TripFormDataType> label={<span className="form-label">结束日期</span>}
                                    name="end_date"
                                    rules={[{ required: true, message: '请输入结束日期' }]}>
                                    <DatePicker placeholder="选择结束日期"
                                        style={{ width: '100%' }}
                                        format="YYYY-MM-DD"
                                        className="custom-input" />
                                </Form.Item>
                            </Col>
                            <Col span={4}>
                                <Form.Item<TripFormDataType> label={<span className="form-label">旅行天数</span>}
                                    name="travel_days">
                                    <div className='days-display-compact'>
                                        <span className="days-value">{travelDays}</span>
                                        <span className="days-unit">天</span>
                                    </div>
                                </Form.Item>
                            </Col>
                        </Row>
                    </div>

                    {/* 第二步:偏好设置 */}
                    <div className="form-section">
                        <div className="section-header">
                            <span className="section-icon">⚙️</span>
                            <span className="section-title">偏好设置</span>
                        </div>

                        <Row gutter={24}>
                            <Col span={8}>
                                <Form.Item<TripFormDataType> label={<span className="form-label">交通方式</span>}
                                    name="transportation">
                                    <Select placeholder="选择交通方式" className="custom-select"
                                        options={[
                                            { value: '公共交通', label: '🚇 公共交通' },
                                            { value: '自驾', label: '🚗 自驾' },
                                            { value: '步行', label: '🚶 步行' }
                                        ]} />
                                </Form.Item>
                            </Col>
                            <Col span={8}>
                                <Form.Item<TripFormDataType> label={<span className="form-label">住宿类型</span>}
                                    name="accommodation">
                                    <Select placeholder="选择住宿类型" className="custom-select"
                                        options={[
                                            { value: '经济型酒店', label: '💰 经济型酒店' },
                                            { value: '舒适型酒店', label: '🏨 舒适型酒店' },
                                            { value: '豪华型酒店', label: '🌟 豪华型酒店' },
                                            { value: '民宿', label: '🏠 民宿' }
                                        ]} />
                                </Form.Item>
                            </Col>
                            <Col span={8}>
                                <Form.Item<TripFormDataType> label={<span className="form-label">旅行偏好</span>}
                                    name="preferences">
                                    <Checkbox.Group options={[
                                        { label: '历史文化', value: '🏛️ 历史文化', className: 'preference-tag' },
                                        { label: '自然风光', value: '🌲 自然风光', className: 'preference-tag' },
                                        { label: '美食体验', value: '🍽️ 美食体验', className: 'preference-tag' },
                                        { label: '购物娱乐', value: '🛍️ 购物娱乐', className: 'preference-tag' },
                                        { label: '休闲放松', value: '🌴 休闲放松', className: 'preference-tag' }
                                    ]} />
                                </Form.Item>
                            </Col>
                        </Row>
                    </div>

                    {/* 额外要求 */}
                    <div className="form-section">
                        <div className="section-header">
                            <span className="section-icon">📝</span>
                            <span className="section-title">额外要求</span>
                        </div>

                        <Form.Item<TripFormDataType> name="free_text_input">
                            <Input.TextArea placeholder="请输入您的额外要求,例如:想去看升旗、需要无障碍设施、对海鲜过敏等..."
                                rows={3}
                                size='large'
                                className="custom-textarea" />
                        </Form.Item>
                    </div>

                    <Form.Item>
                        <Button type='primary' htmlType='submit' size='large' className='submit-button'>
                            {
                                !loading ? <><span className="button-icon">🚀</span>
                                    <span>开始规划我的旅行</span></> : <span>正在生成中...</span>
                            }
                        </Button>
                    </Form.Item>

                    {
                        loading &&
                        <Form.Item>
                            <div className="loading-container">
                                <Progress percent={loadProcess} status="active" strokeColor={{
                                    '0%': '#667eea',
                                    '100%': '#764ba2'
                                }} size={10} />
                            </div>
                            <p className="loading-status">{loadingStatus}</p>
                        </Form.Item>
                    }

                </Form>
            </Card>
        </div >
    )
}

export default Home;