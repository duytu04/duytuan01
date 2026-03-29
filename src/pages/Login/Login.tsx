import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Lock, User, Crosshair, AlertCircle } from 'lucide-react';
import { Button, Input, Card, CardHeader, CardBody, Checkbox, Link, Divider } from '@heroui/react';
import { useAuthStore } from '../../store/authStore';
import authService from '../../services/api/authService';
import { setAccessToken } from '../../services/api/apiClient';

const Login: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { login } = useAuthStore();

    const [username, setUsername] = useState('admin');
    const [password, setPassword] = useState('admin');

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    // Sau khi login → về trang gốc (nếu bị redirect từ PrivateRoute)
    const from = (location.state as { from?: { pathname: string } })?.from?.pathname || '/home';

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const result = await authService.login({ username, password });
            setAccessToken(result.accessToken);
            login(result.user, result.accessToken);
            navigate(from, { replace: true });
        } catch (err: unknown) {
            const axiosErr = err as { response?: { data?: { error?: string; message?: string } } };
            const errorCode = axiosErr.response?.data?.error;

            switch (errorCode) {
                case 'AUTHENTICATION_FAILED':
                    setError('Mã người vận hành hoặc Mã truy cập không chính xác.');
                    break;
                case 'ACCOUNT_LOCKED':
                    setError('Tài khoản tạm thời bị khóa. Vui lòng thử lại sau.');
                    break;
                case 'ACCOUNT_DISABLED':
                    setError('Tài khoản đã bị vô hiệu hóa. Liên hệ chỉ huy.');
                    break;
                case 'TOO_MANY_REQUESTS':
                    setError('Phát hiện truy cập bất thường. Vui lòng đợi.');
                    break;
                default:
                    setError('Mất kết nối trung tâm chỉ huy. Thử lại sau.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex h-screen w-full items-center justify-center bg-background text-foreground bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-content1 via-background to-background">

            <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:32px_32px]"></div>

            <Card className="z-10 w-full max-w-md p-4 shadow-2xl border border-divider/50 bg-content1/80 backdrop-blur-xl">
                <CardHeader className="flex flex-col items-center gap-3 pt-6 pb-2">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/20 text-primary mb-2 shadow-inner">
                        <Crosshair size={32} strokeWidth={2} />
                    </div>
                    <div className="text-center">
                        <h1 className="text-2xl font-bold tracking-tight uppercase">Hệ thống VHR-UAV</h1>
                        <p className="text-sm font-medium text-default-500 uppercase tracking-widest mt-1">
                            Trung tâm chỉ huy & điều khiển
                        </p>
                    </div>
                </CardHeader>

                <Divider className="my-4" />

                <CardBody>
                    {error && (
                        <div className="mb-6 flex items-center gap-3 rounded-lg bg-danger/10 p-4 text-danger border border-danger/20 animate-appearance-in">
                            <AlertCircle size={20} className="shrink-0" />
                            <span className="text-sm font-medium">{error}</span>
                        </div>
                    )}

                    <form onSubmit={handleLogin} className="flex flex-col gap-5">
                        <Input
                            isRequired
                            autoFocus
                            label="Mã định danh"
                            placeholder="Nhập mã ID người vận hành"
                            variant="faded"
                            color="primary"
                            startContent={<User className="text-default-400" size={18} />}
                            value={username}
                            onValueChange={setUsername}
                            isDisabled={loading}
                        />

                        <Input
                            isRequired
                            label="Mã truy cập"
                            placeholder="Nhập mật khẩu an ninh"
                            type="password"
                            variant="faded"
                            color="primary"
                            startContent={<Lock className="text-default-400" size={18} />}
                            value={password}
                            onValueChange={setPassword}
                            isDisabled={loading}
                        />

                        <div className="flex items-center justify-between px-1 mt-1">
                            <Checkbox
                                size="sm"
                                color="primary"
                                classNames={{ label: "text-small text-default-500" }}
                            >
                                Duy trì phiên kết nối
                            </Checkbox>
                            <Link color="primary" href="#" size="sm" className="font-medium">
                                Quên mã truy cập?
                            </Link>
                        </div>

                        <Button
                            type="submit"
                            color="primary"
                            size="lg"
                            className="w-full mt-4 font-bold tracking-wider uppercase shadow-lg shadow-primary/30"
                            isLoading={loading}
                        >
                            {loading ? "ĐANG THIẾT LẬP KẾT NỐI..." : "THIẾT LẬP KẾT NỐI"}
                        </Button>
                    </form>

                    {/* Quick Login Test Roles */}
                    <div className="mt-4">
                        <Divider className="my-3 opacity-50" />
                        <p className="text-center text-[10px] text-default-500 mb-2 uppercase tracking-widest font-mono">Chạm để thử nghiệm UI Roles</p>
                        <div className="flex flex-wrap gap-1.5 justify-center">
                            <Button size="sm" variant="flat" color="danger"
                                onPress={() => { setUsername('admin'); setPassword('admin'); }}
                                className="h-7 text-[10px] font-bold">NATIONAL</Button>
                            <Button size="sm" variant="flat" color="warning"
                                onPress={() => { setUsername('province'); setPassword('admin'); }}
                                className="h-7 text-[10px] font-bold">PROVINCE</Button>
                            <Button size="sm" variant="flat" color="secondary"
                                onPress={() => { setUsername('ward'); setPassword('admin'); }}
                                className="h-7 text-[10px] font-bold">WARD</Button>
                            <Button size="sm" variant="flat" color="primary"
                                onPress={() => { setUsername('operator'); setPassword('admin'); }}
                                className="h-7 text-[10px] font-bold">OPERATOR</Button>
                            <Button size="sm" variant="flat" color="default"
                                onPress={() => { setUsername('citizen'); setPassword('admin'); }}
                                className="h-7 text-[10px] font-bold">CITIZEN</Button>
                        </div>
                    </div>
                </CardBody>
            </Card>

            <div className="absolute bottom-6 text-center text-xs text-default-400 font-mono tracking-widest w-full">
                MẠNG LƯỚI BẢO MẬT QUỐC GIA VHR-UAV v2.0
            </div>
        </div>
    );
};

export default Login;